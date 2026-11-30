import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

/**
 * Server-side admin check for API routes.
 * A user is an admin only if they are logged in with Supabase Auth AND their
 * email is an active row in `admin_users` (checked by the `is_admin()` SQL
 * function from security_lockdown.sql).
 *
 * Usage:
 *   const auth = await requireAdmin()
 *   if (!auth.ok) return auth.response
 */
export async function requireAdmin(): Promise<
  | { ok: true; user: { id: string; email?: string } }
  | { ok: false; response: NextResponse }
> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) }
  }

  const { data: isAdmin, error } = await supabase.rpc("is_admin")
  if (error || isAdmin !== true) {
    return { ok: false, response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) }
  }

  return { ok: true, user: { id: user.id, email: user.email ?? undefined } }
}
