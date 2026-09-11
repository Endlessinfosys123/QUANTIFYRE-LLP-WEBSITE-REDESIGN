import type { Metadata } from "next";
import Link from "next/link";
import { Shield, ArrowLeft, Lock, FileText, CheckCircle2, Mail, MapPin, Globe } from "lucide-react";
import * as motion from "framer-motion/client";

export const metadata: Metadata = {
  title: "Privacy Policy — QUANTIFYRE LLP",
  description: "Privacy policy and data protection disclosures for QUANTIFYRE LLP (LLPIN: ACG-0636).",
};

export default function PrivacyPolicyPage() {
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
              <Shield size={14} /> Legal & Compliance
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-dark tracking-tighter leading-none">
              Privacy <span className="text-primary">Policy.</span>
            </h1>
            <p className="text-lg text-text-secondary font-medium leading-relaxed">
              QUANTIFYRE LLP (LLPIN: ACG-0636) is committed to protecting your personal data, intellectual property, and ensuring transparent data governance.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-black uppercase tracking-widest text-slate-400 border-t border-emerald-50">
              <span>Last Updated: {lastUpdated}</span>
              <span>•</span>
              <span>Governing Jurisdiction: Gujarat, India</span>
              <span>•</span>
              <span>Status: Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl mx-auto space-y-16 text-slate-700">
          
          <div className="p-8 rounded-3xl bg-slate-50 border border-emerald-100/60 flex items-start gap-4">
            <Lock className="text-primary shrink-0 mt-1" size={24} />
            <div className="space-y-2">
              <h3 className="text-lg font-black text-dark">Data Privacy Guarantee</h3>
              <p className="text-sm text-text-secondary font-medium leading-relaxed">
                We never sell, rent, or trade client data or confidential project logic. All engagement details, source code, client records, and API tokens are governed by strict non-disclosure agreements (NDA) by default.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">1. Introduction & Overview</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              This Privacy Policy applies to the services, websites, web applications, client portals, and platforms operated by <strong>QUANTIFYRE LLP</strong> (&quot;QUANTIFYRE&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), registered under the Limited Liability Partnership Act, 2008 with LLPIN: <strong>ACG-0636</strong>, having its principal office at B-402, The Landmark, Opp. Kansar Hotel, Kudasan, Gandhinagar, Gujarat 382421, India.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">2. Information We Collect</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              We collect information to provide high-quality engineering services, respond to project requests, and manage client infrastructure securely:
            </p>
            <ul className="space-y-3">
              {[
                "Contact details: Full Name, Business Email Address, Phone Number, and Company Organization.",
                "Project Specifications: Requirements, technical stacks, architecture briefs, and timeline goals submitted via our contact and consultation forms.",
                "Usage Metrics & Telemetry: Aggregated browser data, IP addresses, referrers, and device types to optimize website responsiveness and accessibility.",
                "Authentication Credentials: Securely hashed authentication credentials for clients accessing administrative portals or private staging builds."
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                  <span className="text-sm font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">3. How We Use Collected Data</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              Information collected is strictly utilized for legitimate business, communication, and technical development operations:
            </p>
            <ul className="space-y-3">
              {[
                "To deliver custom software, web engineering, mobile apps, and AI automation systems as contracted.",
                "To provide responsive 24/7 technical support, code maintenance, and operational reviews.",
                "To generate formal quotes, project agreements, and milestone invoices.",
                "To maintain regulatory compliance with Indian Information Technology regulations (IT Act, 2000 and SPDI Rules 2011)."
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                  <span className="text-sm font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">4. Security & Encryption Standards</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              We employ bank-grade security protocols across our development environments, including TLS 1.3 encryption in transit, AES-256 encryption at rest, role-based access control (RBAC), and multi-factor authentication (MFA) across all repository and cloud hosting platforms.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-dark tracking-tight">5. Contact Our Privacy Officer</h2>
            <p className="leading-relaxed text-text-secondary font-medium">
              If you have any questions regarding your personal data or wish to exercise your rights of rectification, access, or erasure, please contact us:
            </p>
            <div className="p-8 rounded-3xl bg-surface border border-emerald-100 space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="text-primary" size={18} />
                <span className="font-bold text-dark">info@quantifyrellp.space</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-primary" size={18} />
                <span className="font-bold text-dark">QUANTIFYRE LLP, B-402, The Landmark, Kudasan, Gandhinagar, Gujarat 382421</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="text-primary" size={18} />
                <span className="font-bold text-dark">LLPIN: ACG-0636 · Registered in India</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
