import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ArrowRight, CheckCircle2, Sparkles, MapPin, Clock, DollarSign, HeartHandshake, Laptop, Rocket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroBadge, HeroGridBg, FloatingShape } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Careers — Build the Future with QUANTIFYRE LLP",
  description: "Join QUANTIFYRE LLP. Explore high-impact engineering, AI, and design roles in Gandhinagar, Gujarat & remote.",
};

const OPEN_ROLES = [
  {
    id: "ai-engineer",
    title: "Senior AI & Automation Engineer",
    department: "Artificial Intelligence",
    location: "Gandhinagar / Hybrid",
    type: "Full-Time",
    experience: "3+ Years",
    description: "Architect and deploy production LLM pipelines, autonomous agents, and computer vision systems for enterprise workflows.",
    skills: ["Python", "FastAPI", "OpenAI / Claude APIs", "LangChain", "Vector DBs", "Docker"]
  },
  {
    id: "fullstack-lead",
    title: "Lead Full-Stack Next.js Engineer",
    department: "Software Engineering",
    location: "Gandhinagar / Hybrid",
    type: "Full-Time",
    experience: "3+ Years",
    description: "Lead development on mission-critical Next.js 15 web applications, high-performance APIs, and reactive dashboards.",
    skills: ["React 19", "Next.js", "TypeScript", "TailwindCSS", "PostgreSQL", "Node.js"]
  },
  {
    id: "product-designer",
    title: "Product & UI/UX Designer",
    department: "Design Studio",
    location: "Gandhinagar / Hybrid",
    type: "Full-Time",
    experience: "2+ Years",
    description: "Design world-class user interfaces, responsive design systems, micro-animations, and client product experiences.",
    skills: ["Figma", "Design Systems", "Prototyping", "User Research", "Web & Mobile UX"]
  },
  {
    id: "devops-cloud",
    title: "DevOps & Cloud Infrastructure Specialist",
    department: "Cloud Engineering",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "2+ Years",
    description: "Oversee zero-downtime deployment pipelines, container orchestration, cloud security, and database replication.",
    skills: ["AWS / GCP", "Docker", "Kubernetes", "CI/CD", "PostgreSQL", "Linux"]
  }
];

const PERKS = [
  {
    icon: Laptop,
    title: "Latest Hardware & Tools",
    desc: "Top-tier MacBooks and workstations, AI tool access (GPT-4, Claude Pro, Cursor), and all development licenses paid."
  },
  {
    icon: Rocket,
    title: "High-Impact Work",
    desc: "No boring maintenance on 20-year-old code. You build modern systems from scratch using state-of-the-art tech."
  },
  {
    icon: HeartHandshake,
    title: "Competitive Compensation",
    desc: "Top-of-market salaries, performance bonuses, milestone incentives, and rapid career progression."
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    desc: "Flexible working hours, hybrid options, paid leaves, and an outcome-driven culture without micromanagement."
  }
];

export default function CareersPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* ── HERO ── */}
      <section className="relative pt-44 pb-24 overflow-hidden bg-white border-b border-emerald-50">
        <HeroGridBg variant="dots" />
        <FloatingShape size={500} x="-10%" y="-20%" color="rgba(34,197,94,0.06)" blur={100} delay={0} />
        <FloatingShape size={350} x="70%" y="40%" color="rgba(16,185,129,0.05)" blur={80} delay={2} />

        <div className="container-custom relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <div className="flex justify-center">
            <HeroBadge icon={<Briefcase size={14} />} label="We're Hiring Engineering Talent" />
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-dark tracking-tighter leading-[0.92]">
            Build The Future, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-emerald-400">
              Faster With Us.
            </span>
          </h1>

          <p className="text-xl text-text-secondary font-medium leading-relaxed max-w-2xl mx-auto">
            At QUANTIFYRE LLP, we solve ambitious technical challenges for high-growth enterprises worldwide. Explore open positions and grow with us.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button href="#open-roles" size="lg" className="h-14 px-8 rounded-2xl text-base font-black shadow-lg shadow-primary/20">
              View Open Roles <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="h-14 px-8 rounded-2xl text-base font-black bg-white border-emerald-100">
              General Inquiries
            </Button>
          </div>
        </div>
      </section>

      {/* ── PERKS & CULTURE ── */}
      <section className="py-24 bg-surface border-b border-border">
        <div className="container-custom">
          <div className="text-center space-y-4 mb-16">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Why Join Us</div>
            <h2 className="text-4xl md:text-5xl font-black text-dark tracking-tight">Life at QUANTIFYRE</h2>
            <p className="text-text-secondary font-medium max-w-xl mx-auto">
              We empower engineers and designers to do the best work of their careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PERKS.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <div key={i} className="bg-white rounded-3xl p-8 border border-border shadow-sm hover:border-primary/40 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-black text-dark mb-3 tracking-tight">{perk.title}</h3>
                  <p className="text-text-secondary font-medium text-sm leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OPEN ROLES ── */}
      <section id="open-roles" className="py-24 bg-white">
        <div className="container-custom max-w-5xl">
          <div className="text-center space-y-4 mb-16">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Career Opportunities</div>
            <h2 className="text-4xl md:text-5xl font-black text-dark tracking-tight">Open Positions</h2>
            <p className="text-text-secondary font-medium max-w-xl mx-auto">
              Find your next role. We look for passionate builders who take pride in code craftsmanship.
            </p>
          </div>

          <div className="space-y-6">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.id}
                className="bg-surface rounded-3xl p-8 md:p-10 border border-border hover:border-primary/40 hover:shadow-xl transition-all duration-300 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full text-xs font-black text-emerald-600">
                        {role.department}
                      </span>
                      <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                        <MapPin size={12} /> {role.location}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        • {role.type}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-dark tracking-tight">
                      {role.title}
                    </h3>
                  </div>

                  <a
                    href={`mailto:info@quantifyrellp.space?subject=Application for ${encodeURIComponent(role.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:shadow-primary/30 transition-all shrink-0"
                  >
                    Apply Now <ArrowRight size={16} />
                  </a>
                </div>

                <p className="text-text-secondary font-medium leading-relaxed">
                  {role.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white border border-border rounded-lg text-xs font-bold text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Direct Apply CTA */}
          <div className="mt-16 p-10 rounded-3xl bg-slate-50 border border-border text-center space-y-4">
            <h3 className="text-2xl font-black text-dark">Don&apos;t see an exact match?</h3>
            <p className="text-text-secondary font-medium max-w-xl mx-auto">
              We&apos;re always interested in meeting exceptional engineers, designers, and AI specialists. Send your resume and portfolio to us directly.
            </p>
            <div>
              <a
                href="mailto:info@quantifyrellp.space?subject=Spontaneous Application - Engineering/Design"
                className="inline-flex items-center gap-2 text-primary font-black hover:underline"
              >
                Send CV to info@quantifyrellp.space →
              </a>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
