import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { Resend } from "resend"
import { supabaseAdmin } from "@/lib/supabase-admin"

export const runtime = "nodejs"

const InquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional().default(""),
  message: z.string().trim().min(5).max(3000),
  services: z.array(z.string().max(100)).max(20).optional().default([]),
  // Honeypot: real users never see or fill this field.
  website: z.string().optional().default(""),
})

// Best-effort rate limit (per server instance): 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>()
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  const parsed = InquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 })
  }
  const d = parsed.data

  // Bots fill the honeypot — pretend success, store nothing.
  if (d.website) return NextResponse.json({ success: true })

  const { data: inquiry, error } = await supabaseAdmin
    .from("contact_inquiries")
    .insert({
      full_name: d.name,
      email: d.email,
      phone: d.phone,
      project_details: d.message,
      services_interested: d.services,
      status: "new",
    })
    .select("id")
    .single()

  if (error) {
    console.error("contact insert failed:", error)
    return NextResponse.json({ error: "Could not save your inquiry. Please email us directly." }, { status: 500 })
  }

  // Email notification (inquiry is already saved even if this fails).
  const apiKey = process.env.RESEND_API_KEY
  if (apiKey) {
    try {
      const resend = new Resend(apiKey)
      const to = (process.env.CONTACT_NOTIFY_EMAIL || "info@quantifyrellp.space").split(",").map((s) => s.trim())
      const from = process.env.CONTACT_FROM_EMAIL || "QUANTIFYRE Website <onboarding@resend.dev>"
      const adminUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://quantifyrellp.space"}/admin/inquiries`

      const { error: mailError } = await resend.emails.send({
        from,
        to,
        replyTo: d.email,
        subject: `New inquiry: ${d.name}${d.services.length ? ` — ${d.services.join(", ")}` : ""}`,
        html: `
          <h2>New website inquiry</h2>
          <p><b>Name:</b> ${esc(d.name)}<br/>
          <b>Email:</b> <a href="mailto:${esc(d.email)}">${esc(d.email)}</a><br/>
          <b>Phone:</b> ${esc(d.phone || "—")}<br/>
          <b>Services:</b> ${esc(d.services.join(", ") || "—")}</p>
          <p><b>Project details:</b><br/>${esc(d.message).replace(/\n/g, "<br/>")}</p>
          <p><a href="${adminUrl}">Open in admin panel →</a></p>
          <p style="color:#888;font-size:12px">Reply to this email to answer the client directly.</p>`,
      })
      if (mailError) throw mailError

      await supabaseAdmin.from("contact_inquiries").update({ email_notified: true }).eq("id", inquiry.id)
    } catch (e) {
      console.error("contact email failed:", e)
    }
  } else {
    console.warn("RESEND_API_KEY not set — inquiry saved but no email sent.")
  }

  return NextResponse.json({ success: true })
}
