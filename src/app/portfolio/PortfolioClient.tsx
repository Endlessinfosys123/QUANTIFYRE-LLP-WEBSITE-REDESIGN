"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, TrendingUp, Users, Globe, Clock, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TypewriterHeadline, HeroBadge, FloatingShape, HeroGridBg } from "@/components/ui/PageHero";

const STATS = [
  { icon: TrendingUp, value: "12+", label: "Projects Delivered", color: "#22c55e" },
  { icon: Users,      value: "8+",  label: "Happy Clients",      color: "#10b981" },
  { icon: Globe,      value: "4",   label: "Countries Served",   color: "#6ee7b7" },
  { icon: Clock,      value: "100%",label: "On-Time Delivery",   color: "#34d399" },
];

interface PortfolioClientProps {
  projects: any[];
}

export function PortfolioClient({ projects }: PortfolioClientProps) {
  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <main className="bg-white min-h-screen">

      {/* ═══ HERO — Typewriter + Animated Stat Burst ═══ */}
      <section className="relative pt-44 pb-28 overflow-hidden bg-white border-b border-emerald-50">
        <HeroGridBg variant="dots" />
        <FloatingShape size={550} x="-12%" y="-20%" color="rgba(34,197,94,0.06)"  blur={110} delay={0} />
        <FloatingShape size={380} x="68%"  y="55%"  color="rgba(16,185,129,0.05)" blur={80}  delay={2} />
        <FloatingShape size={240} x="82%"  y="-10%" color="rgba(110,231,183,0.07)" blur={55} delay={1} />

        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 right-0 h-[2px] origin-left"
          style={{ background: "linear-gradient(90deg, #22c55e, #10b981, #6ee7b7, transparent)" }}
        />

        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-10">

            {/* Badge */}
            <div className="flex justify-center">
              <HeroBadge icon={<Briefcase size={14} />} label="Case Study Registry — Quantifyre LLP" />
            </div>

            {/* Typewriter headline */}
            <div className="space-y-4">
              <TypewriterHeadline
                text="Our Work."
                className="text-7xl md:text-[9rem] font-black text-dark tracking-tighter leading-[0.88]"
                delay={0.2}
                speed={0.06}
              />
              <motion.p
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 1.2, duration: 0.65 }}
                className="text-xl text-text-secondary font-medium leading-relaxed max-w-2xl mx-auto"
              >
                Real projects. Real clients. Real results. Every case study here represents a business problem we solved with precision engineering.
              </motion.p>
            </div>

            {/* Animated stat cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 1.4 } } }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, scale: 0.7, y: 20 },
                      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 16 } },
                    }}
                    whileHover={{ y: -5, boxShadow: `0 12px 30px ${s.color}22` }}
                    className="text-center p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm transition-all cursor-default"
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `${s.color}18` }}>
                      <Icon size={16} style={{ color: s.color }} />
                    </div>
                    <div className="text-2xl font-black mb-0.5" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-[8px] font-black uppercase tracking-widest text-slate-400">{s.label}</div>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══ FEATURED CASE STUDY ═══ */}
      {featured && (
        <section className="py-20 bg-surface border-b border-border">
          <div className="container-custom">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8">Featured Case Study</div>
            <div className="bg-white rounded-3xl border border-border shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-10 md:p-14 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-black text-primary uppercase tracking-widest">
                      {featured.category || "Flagship"}
                    </span>
                    <span className="text-xs font-black text-text-secondary uppercase tracking-widest">Enterprise Solution</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-dark tracking-tighter leading-tight">
                    {featured.title}
                  </h2>
                  <p className="text-text-secondary font-medium leading-relaxed">
                    {featured.description}
                  </p>
                </div>

                {featured.technologies && (
                  <div className="space-y-2">
                    <div className="text-[9px] font-black uppercase tracking-widest text-text-secondary">Technology Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(featured.technologies) ? featured.technologies : []).map((t: string) => (
                        <span key={t} className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-black text-dark">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                  <Button href={`/portfolio/${featured.slug || featured.id}`} size="lg" className="h-13 px-8 rounded-2xl font-black text-sm">
                    Read Case Study <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </div>

              <div className="relative aspect-video lg:aspect-auto min-h-[320px] bg-surface overflow-hidden border-t lg:border-t-0 lg:border-l border-border">
                {featured.thumbnail_url ? (
                  <Image src={featured.thumbnail_url} alt={featured.title} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-[#0ea5e9]/10">
                    <span className="text-8xl font-black text-primary/15">{featured.title?.[0]}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ ALL CASE STUDIES GRID ═══ */}
      <section className="py-24 bg-white border-b border-border">
        <div className="container-custom">
          <div className="space-y-16">
            <div className="text-center space-y-4">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Portfolio Registry</div>
              <h2 className="text-4xl md:text-5xl font-black text-dark tracking-tighter">
                All Shipped <span className="text-primary">Projects</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((proj: any, i: number) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link href={`/portfolio/${proj.slug || proj.id}`}
                    className="group block bg-white rounded-3xl border border-border shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all duration-500 overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                      {proj.thumbnail_url ? (
                        <Image src={proj.thumbnail_url} alt={proj.title} fill className="object-cover transition-transform duration-[6s] group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-[#0ea5e9]/10 flex items-center justify-center">
                          <span className="text-7xl font-black text-primary/10">{proj.title?.[0]}</span>
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-dark text-[10px] font-black uppercase tracking-widest rounded-full border border-border/50">
                          {proj.category || "Case Study"}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-sm">
                        <ArrowUpRight size={15} className="text-dark" />
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-black text-dark tracking-tight group-hover:text-primary transition-colors">{proj.title}</h3>
                      <p className="text-text-secondary font-medium text-sm leading-relaxed line-clamp-2">{proj.description}</p>
                      {proj.technologies && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {(Array.isArray(proj.technologies) ? proj.technologies : []).slice(0, 4).map((t: string) => (
                            <span key={t} className="px-3 py-1 bg-surface border border-border rounded-full text-[10px] font-black text-text-secondary">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA — Light ═══ */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tighter leading-none">
              Your Project<br /><span className="text-primary">Next?</span>
            </h2>
            <p className="text-xl text-text-secondary font-medium max-w-xl mx-auto">
              Let&apos;s turn your idea into the next case study on this page. Book a free consultation — proposal in 48 hours.
            </p>
            <Button href="/contact" size="lg" className="h-16 px-10 rounded-2xl text-lg font-black shadow-xl shadow-primary/20">
              Start a Project <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

    </main>
  );
}
