"use client";

import { useRef, useEffect, useState } from "react";
import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";

const phases = [
  {
    id: "ph1-3",
    label: "Ph 1–3",
    title: "Foundation",
    months: "Mo 1–6",
    description: "Discovery, Architecture & MVP Infrastructure",
    gated: false,
  },
  {
    id: "ph4",
    label: "Ph 4",
    title: "API Integration",
    months: "Mo 7–9",
    description: "Meta Ads, Google Ads & Maps Platform APIs",
    gated: true,
  },
  {
    id: "ph5",
    label: "Ph 5",
    title: "AI Engine",
    months: "Mo 10–13",
    description: "ML models, MLOps pipeline, XAI dashboard",
    gated: true,
  },
  {
    id: "ph6-8",
    label: "Ph 6–8",
    title: "Dashboards",
    months: "Mo 14–19",
    description: "3 dashboards, campaign wizard, analytics engine",
    gated: false,
  },
  {
    id: "ph9-11",
    label: "Ph 9–11",
    title: "QA & Launch",
    months: "Mo 20–24",
    description: "Security audit, load testing, public launch",
    gated: true,
  },
  {
    id: "ph12",
    label: "Ph 12",
    title: "Continuous Optimization",
    months: "Post-launch",
    description: "Feature Enhancement & ongoing optimization",
    gated: false,
    openEnded: true,
  },
];

export function Roadmap() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    let ctx: ReturnType<typeof import("gsap")["gsap"]["context"]> | null = null;

    const loadGSAP = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsapModule.gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;

      ctx = gsapModule.gsap.context(() => {
        const tl = gsapModule.gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 30%",
            end: "bottom 50%",
            scrub: 1,
          },
        });

        phases.forEach((_, i) => {
          tl.to(
            {},
            {
              duration: 1,
              onUpdate: function () {
                setActiveIndex(i);
              },
            },
            i
          );
        });
      }, sectionRef);
    };

    loadGSAP();
    return () => { ctx?.revert(); };
  }, [prefersReducedMotion]);

  return (
    <SectionWrapper id="roadmap" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            Roadmap
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            20–26 month phased plan.
          </h2>
        </SectionItem>

        <div ref={sectionRef} className="mt-16">
          {/* Desktop: horizontal timeline */}
          <div className="hidden md:block">
            {/* Timeline line */}
            <div className="relative mb-10 h-1 rounded-full bg-stone-200/80">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-600 to-orange-500 transition-all duration-700 ease-out"
                style={{
                  width: `${((activeIndex + 1) / phases.length) * 100}%`,
                }}
              />
              {phases.map((phase, i) => (
                <div
                  key={phase.id}
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{ left: `${(i / (phases.length - 1)) * 100}%` }}
                >
                  <div
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      i <= activeIndex
                        ? "border-violet-600 bg-violet-600 scale-125"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    {phase.gated && i > activeIndex && (
                      <svg
                        className="absolute -top-5 left-1/2 -translate-x-1/2 h-3.5 w-3.5 text-stone-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
              {/* Open-ended arrow */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2">
                <svg className="h-4 w-4 text-stone-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 12h14m-4-4l4 4-4 4" />
                </svg>
              </div>
            </div>

            {/* Phase cards */}
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${phases.length}, 1fr)` }}>
              {phases.map((phase, i) => (
                <div
                  key={phase.id}
                  className={`rounded-xl border p-4 transition-all duration-500 ${
                    i <= activeIndex
                      ? "border-violet-200 bg-white shadow-md shadow-violet-500/5"
                      : "border-stone-200/60 bg-stone-50/50 opacity-40"
                  } ${phase.openEnded ? "border-dashed" : ""}`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      i <= activeIndex ? "text-violet-500" : "text-stone-400"
                    }`}
                  >
                    {phase.label}
                  </span>
                  <h4
                    className={`font-display text-sm font-bold mt-1 ${
                      i <= activeIndex ? "text-stone-900" : "text-stone-400"
                    }`}
                  >
                    {phase.title}
                  </h4>
                  <p
                    className={`text-xs mt-0.5 ${
                      i <= activeIndex ? "text-orange-500 font-semibold" : "text-stone-300"
                    }`}
                  >
                    {phase.months}
                  </p>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      i <= activeIndex ? "text-stone-500" : "text-stone-300"
                    }`}
                  >
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden space-y-6">
            {phases.map((phase, i) => (
              <SectionItem key={phase.id}>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        phase.gated
                          ? "bg-stone-100 text-stone-500 border border-stone-200"
                          : "bg-violet-600 text-white"
                      }`}
                    >
                      {phase.gated ? (
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </div>
                    {i < phases.length - 1 && (
                      <div
                        className={`w-px flex-1 mt-2 ${
                          phase.openEnded
                            ? "border-l border-dashed border-stone-300"
                            : "bg-gradient-to-b from-violet-300 to-stone-200"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-violet-500">
                      {phase.label} · {phase.months}
                    </span>
                    <h4 className="font-display text-base font-bold text-stone-900 mt-0.5">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-stone-500 mt-1 leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </SectionItem>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
