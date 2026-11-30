import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // getUser(). A simple mistake can make it very hard to debug
  // issues with users being logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAdminArea =
    request.nextUrl.pathname.startsWith('/admin') &&
    request.nextUrl.pathname !== '/admin/login'

  if (isAdminArea) {
    // Logged in is not enough: the email must be an active row in admin_users.
    let allowed = false
    if (user) {
      const { data: isAdmin, error } = await supabase.rpc('is_admin')
      allowed = !error && isAdmin === true
      if (!allowed) await supabase.auth.signOut()
    }

    if (!allowed) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      url.search = user ? '?error=not_admin' : ''
      const redirect = NextResponse.redirect(url)
      // keep any cookie changes (e.g. sign-out) on the redirect response
      supabaseResponse.cookies.getAll().forEach((c) => redirect.cookies.set(c))
      return redirect
    }
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is. If you're
  // creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but remember that it should return a response.
  // 4. Return the myNewResponse object.
  // If you do not return supabaseResponse, you're potentially setting other cookies
  // on top of it, making it even harder to debug.

  return supabaseResponse
}
