"use client";

import { useRef, useEffect, useState } from "react";
import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";

const steps = [
  {
    number: "01",
    title: "PREDICT",
    description: "ML models identify users most likely to visit, before they even search.",
    color: "violet",
  },
  {
    number: "02",
    title: "PERSONALIZE",
    description: "Dynamic ad creatives optimized in real-time per user behavior profile.",
    color: "violet",
  },
  {
    number: "03",
    title: "SEGMENT",
    description: "Auto-cluster audiences: commuters, loyalists, competitor-visitors & more.",
    color: "orange",
  },
  {
    number: "04",
    title: "PROVE",
    description: "Scientific walk-in attribution — closes the loop from ad impression to store visit.",
    color: "orange",
  },
];

export function Solution() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    let gsapInstance: typeof import("gsap") | null = null;
    let scrollTriggerInstance: typeof import("gsap/ScrollTrigger") | null = null;
    let ctx: ReturnType<typeof import("gsap")["gsap"]["context"]> | null = null;

    const loadGSAP = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsapInstance = gsapModule;
      gsapModule.gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;

      ctx = gsapModule.gsap.context(() => {
        const tl = gsapModule.gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 20%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        });

        steps.forEach((_, i) => {
          tl.to(
            {},
            {
              duration: 1,
              onUpdate: function () {
                setActiveStep(i);
              },
            },
            i
          );
        });
      }, sectionRef);
    };

    loadGSAP();

    return () => {
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  const lineProgress = ((activeStep + 1) / steps.length) * 100;

  return (
    <SectionWrapper id="solution" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            The Solution
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            A 4-step AI engine that closes the loop.
          </h2>
        </SectionItem>

        <div ref={sectionRef} className="mt-16">
          {/* Desktop: horizontal layout */}
          <div className="hidden md:block">
            {/* Progress line */}
            <div className="relative mb-12 h-1 rounded-full bg-stone-200/80">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-600 to-orange-500 transition-all duration-500 ease-out"
                style={{ width: `${lineProgress}%` }}
              />
              {steps.map((_, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{ left: `${(i / (steps.length - 1)) * 100}%` }}
                >
                  <div
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      i <= activeStep
                        ? "border-violet-600 bg-violet-600 scale-125"
                        : "border-stone-300 bg-white"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border p-6 transition-all duration-500 ${
                    i <= activeStep
                      ? "border-violet-200 bg-white shadow-lg shadow-violet-500/5 scale-[1.02]"
                      : "border-stone-200/60 bg-stone-50/50 opacity-50"
                  }`}
                >
                  <span
                    className={`inline-block text-xs font-bold tracking-widest mb-3 ${
                      i <= activeStep ? "text-violet-600" : "text-stone-400"
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3
                    className={`font-display text-xl font-bold mb-2 ${
                      i <= activeStep ? "text-stone-900" : "text-stone-400"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      i <= activeStep ? "text-stone-500" : "text-stone-300"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical stepper */}
          <div className="md:hidden space-y-6">
            {steps.map((step, i) => (
              <SectionItem key={i}>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold">
                      {step.number}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-violet-300 to-stone-200 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display text-lg font-bold text-stone-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500 leading-relaxed">
                      {step.description}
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
