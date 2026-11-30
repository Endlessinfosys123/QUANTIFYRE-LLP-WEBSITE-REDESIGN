import { NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { revalidatePath, revalidateTag } from "next/cache"

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin()
    if (!auth.ok) return auth.response

    const { path, tag } = await req.json()

    if (path) {
      revalidatePath(path, 'page')
    }
    
    if (tag) {
      revalidateTag(tag, 'max')
    }

    return NextResponse.json({ 
      success: true, 
      revalidated: !!(path || tag),
      now: Date.now() 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
