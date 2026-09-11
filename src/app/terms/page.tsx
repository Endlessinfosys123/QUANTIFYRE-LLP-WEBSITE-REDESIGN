import type { Metadata } from "next";
import Link from "next/link";
import { Scale, ArrowLeft, CheckCircle2, ShieldCheck, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — QUANTIFYRE LLP",
  description: "Terms and conditions of engineering and development engagements with QUANTIFYRE LLP (LLPIN: ACG-0636).",
};

export default function TermsPage() {
  const lastUpdated = "May 15, 2025";

  return (
    <main className="bg-white min-h-screen">
      {/* ── Header ── */}
      <section className="relative pt-44 pb-16 overflow-hidden bg-white border-b border-emerald-50">
        <div className="container-custom relative z-10 max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-black uppercase tracking-widest">
              <Scale size={14} /> Service Terms
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-dark tracking-tighter leading-none">
              Terms of <span className="text-primary">Service.</span>
            </h1>
            <p className="text-lg text-text-secondary font-medium leading-relaxed">
              Standard operating terms, service level agreements, and engagement guidelines with QUANTIFYRE LLP.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-black uppercase tracking-widest text-slate-400 border-t border-emerald-50">
              <span>Effective Date: {lastUpdated}</span>
              <span>•</span>
              <span>LLPIN: ACG-0636</span>
              <span>•</span>
              <span>Jurisdiction: Gandhinagar, Gujarat, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl mx-auto space-y-16 text-slate-700">

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">1. Acceptance of Terms</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              By accessing the website at <Link href="/" className="text-primary font-bold">quantifyrellp.space</Link>, engaging with our engineering consultancy, or commissioning software, mobile apps, or AI systems from <strong>QUANTIFYRE LLP</strong>, you acknowledge and agree to be bound by these Terms of Service and all applicable laws and regulations of India.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">2. Scope of Engineering Services</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              QUANTIFYRE LLP provides specialized technology services including but not limited to custom enterprise software, artificial intelligence and workflow automation, full-stack Next.js and web development, mobile application engineering, and UI/UX product design.
            </p>
            <ul className="space-y-3">
              {[
                "All deliverables are executed in accordance with formally approved Project Scope of Work (SOW) documents.",
                "Client-approved sprints and milestones undergo verification on dedicated staging environments before production cutover.",
                "Post-deployment warranties cover bug fixes and code stability for a minimum agreed period as stipulated in project contracts."
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                  <span className="text-sm font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">3. Intellectual Property Rights</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              Upon receipt of full settlement of contractual fees, all customized source code, database architectures, graphics, and proprietary workflows engineered specifically for the client transfer completely to the client. QUANTIFYRE LLP retains ownership of its pre-existing libraries, toolkits, and foundational algorithms.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">4. Payment & Milestone Schedules</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              Invoices are issued based on mutually signed milestones or retainer periods. Payments are processed in INR (₹) or USD ($) via direct bank wire transfers, UPI, or designated international payment gateways.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">5. Contact Information</h2>
            <div className="p-8 rounded-3xl bg-surface border border-emerald-100 space-y-3">
              <p className="font-bold text-dark">Legal Department, QUANTIFYRE LLP</p>
              <p className="text-sm text-text-secondary">Email: <a href="mailto:info@quantifyrellp.space" className="text-primary font-bold">info@quantifyrellp.space</a></p>
              <p className="text-sm text-text-secondary">Address: B-402, The Landmark, Opp. Kansar Hotel, Kudasan, Gandhinagar, Gujarat 382421</p>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
