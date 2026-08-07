"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { AnimatedNumber } from "@/components/ui/animated-number";

const problems = [
  {
    stat: "80",
    statSuffix: "%",
    statValue: 80,
    glyph: false,
    headline: "Ad Spend Wasted",
    description:
      "Businesses lose ~80% of their digital budget targeting the wrong audience. Crores burning every quarter with zero accountability.",
  },
  {
    stat: "0",
    statSuffix: "",
    statValue: 0,
    glyph: true,
    glyphChar: "0",
    headline: "Zero Intelligence in Tools",
    description:
      "Standard geo-fencing is a dumb circle on a map. It treats resident, commuter, and passer-by identically — no segmentation, no learning.",
  },
  {
    stat: "?",
    statSuffix: "",
    statValue: 0,
    glyph: true,
    glyphChar: "?",
    headline: "No Marketing Attribution",
    description:
      "No scientific proof a digital ad drove an in-store visit. ROI is completely invisible to CEOs making million-rupee budget decisions.",
  },
];

export function Problem() {
  return (
    <SectionWrapper id="problem" className="py-24 md:py-32" showDivider={false}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            The Problem
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-2xl">
            Digital advertising is burning money in the dark.
          </h2>
        </SectionItem>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {problems.map((problem, i) => (
            <SectionItem key={i}>
              <div className="group relative rounded-2xl border border-stone-200/80 bg-white/70 p-8 backdrop-blur-sm transition-all hover:border-violet-200/60 hover:shadow-lg hover:shadow-violet-500/5">
                <div className="mb-6">
                  {problem.glyph ? (
                    <span className="font-display text-7xl font-black text-stone-200 leading-none select-none">
                      {problem.glyphChar}
                    </span>
                  ) : (
                    <span className="font-display text-7xl font-black leading-none">
                      <AnimatedNumber
                        value={problem.statValue}
                        suffix={problem.statSuffix}
                        className="bg-gradient-to-br from-orange-500 to-orange-600 bg-clip-text text-transparent"
                      />
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">
                  {problem.headline}
                </h3>
                <p className="text-sm text-stone-500 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </SectionItem>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
