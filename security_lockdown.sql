-- ============================================================================
-- QUANTIFYRE LLP — SECURITY LOCKDOWN
-- Run this ONCE in Supabase Dashboard → SQL Editor, BEFORE deploying the code
-- on branch fix/admin-security-and-inquiry-email.
--
-- What it fixes:
--   1. admin_users (incl. password_hash) was readable by anyone on the internet.
--   2. Any logged-in Supabase user (and anyone could sign up) had full
--      write/delete access to every content table and to all inquiries.
--      Now only emails listed in admin_users (is_active = true) count as admin.
--   3. Adds follow-up columns to contact_inquiries for the CRM features.
--
-- Safe to run more than once.
-- ============================================================================

-- 1. is_admin(): true only if the logged-in user's email is an active admin.
--    SECURITY DEFINER so it can read admin_users even though RLS blocks others.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      AND coalesce(is_active, true) = true
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM public;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- 2. Lock admin_users: nobody reads it through the public API except admins.
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
DO $$
DECLARE p record;
BEGIN
  FOR p IN SELECT policyname FROM pg_policies
           WHERE schemaname = 'public' AND tablename = 'admin_users'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.admin_users', p.policyname);
  END LOOP;
END $$;
REVOKE ALL ON public.admin_users FROM anon;
CREATE POLICY "Admins read admin_users" ON public.admin_users
  FOR SELECT TO authenticated USING (public.is_admin());

-- 3. Every policy that granted access just for being "authenticated"
--    (FOR ALL / INSERT / UPDATE / DELETE, or SELECT limited to logged-in users)
--    is narrowed to is_admin(). Public read policies (TO anon, authenticated)
--    and the public contact-form insert policy are left untouched.
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT schemaname, tablename, policyname, cmd, roles, qual, with_check
    FROM pg_policies
    WHERE schemaname IN ('public', 'storage')
      AND tablename <> 'admin_users'
      AND NOT ('anon' = ANY(roles))
      AND (
        roles = ARRAY['authenticated']::name[]
        OR coalesce(qual, '') ILIKE '%auth.role()%authenticated%'
        OR coalesce(with_check, '') ILIKE '%auth.role()%authenticated%'
        OR coalesce(qual, '') ILIKE '%auth.uid() IS NOT NULL%'
      )
  LOOP
    IF p.cmd = 'INSERT' THEN
      EXECUTE format('ALTER POLICY %I ON %I.%I WITH CHECK (public.is_admin())',
                     p.policyname, p.schemaname, p.tablename);
    ELSIF p.cmd IN ('SELECT', 'DELETE') THEN
      EXECUTE format('ALTER POLICY %I ON %I.%I USING (public.is_admin())',
                     p.policyname, p.schemaname, p.tablename);
    ELSE -- ALL / UPDATE
      EXECUTE format('ALTER POLICY %I ON %I.%I USING (public.is_admin()) WITH CHECK (public.is_admin())',
                     p.policyname, p.schemaname, p.tablename);
    END IF;
    RAISE NOTICE 'Restricted to admins: %.% → %', p.schemaname, p.tablename, p.policyname;
  END LOOP;
END $$;

-- 4. Follow-up (CRM) fields on inquiries.
ALTER TABLE public.contact_inquiries ADD COLUMN IF NOT EXISTS admin_notes      TEXT;
ALTER TABLE public.contact_inquiries ADD COLUMN IF NOT EXISTS follow_up_date   DATE;
ALTER TABLE public.contact_inquiries ADD COLUMN IF NOT EXISTS last_contacted_at TIMESTAMPTZ;
ALTER TABLE public.contact_inquiries ADD COLUMN IF NOT EXISTS email_notified   BOOLEAN DEFAULT false;

NOTIFY pgrst, 'reload schema';

-- 5. Check: this should list your admin email(s). If your login email is not
--    here you will be locked out of /admin — add it with an INSERT first.
SELECT email, role, is_active FROM public.admin_users;

-- ============================================================================
-- ALSO DO THIS IN THE DASHBOARD (cannot be done from SQL):
--   Authentication → Sign In / Providers → Email → turn OFF "Allow new users to sign up".
-- ============================================================================
