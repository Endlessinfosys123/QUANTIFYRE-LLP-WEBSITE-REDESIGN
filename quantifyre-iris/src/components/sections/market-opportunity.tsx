"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { AnimatedNumber } from "@/components/ui/animated-number";

const supportingStats = [
  { value: 19.5, suffix: "%", label: "CAGR — India LBS Market 2025–2030" },
  { value: 22.1, suffix: "%", label: "CAGR — Geo-Fencing Market India" },
  { value: 1, suffix: "B+", label: "Smartphone Users by 2030" },
  { value: 680, prefix: "$", suffix: "B+", label: "Global Digital Ad Spend" },
];

export function MarketOpportunity() {
  return (
    <SectionWrapper id="market" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            Market Opportunity
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            A massive, underpenetrated market.
          </h2>
        </SectionItem>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 items-center">
          {/* TAM → SAM → SOM concentric visual */}
          <SectionItem>
            <div className="relative mx-auto w-full max-w-md aspect-square flex items-center justify-center">
              {/* TAM ring */}
              <div className="absolute inset-0 rounded-full border-2 border-violet-200/40 bg-violet-50/20 flex items-center justify-center">
                <span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-bold text-violet-400 uppercase tracking-widest">
                  TAM
                </span>
                <span className="absolute top-10 left-1/2 -translate-x-1/2 text-sm font-semibold text-violet-500 whitespace-nowrap">
                  <AnimatedNumber value={15700} prefix="₹" suffix=" Cr" className="tabular-nums" />
                </span>
              </div>

              {/* SAM ring */}
              <div className="absolute inset-[18%] rounded-full border-2 border-violet-300/50 bg-violet-100/25 flex items-center justify-center">
                <span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-bold text-violet-500 uppercase tracking-widest">
                  SAM
                </span>
                <span className="absolute top-10 left-1/2 -translate-x-1/2 text-sm font-semibold text-violet-600 whitespace-nowrap">
                  <AnimatedNumber value={2500} prefix="₹" suffix=" Cr" className="tabular-nums" />
                </span>
              </div>

              {/* SOM core */}
              <div className="absolute inset-[36%] rounded-full border-2 border-violet-500/60 bg-gradient-to-br from-violet-500/20 to-orange-500/10 flex flex-col items-center justify-center shadow-lg shadow-violet-500/10">
                <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">
                  SOM
                </span>
                <span className="text-lg font-bold text-violet-700 mt-1">
                  <AnimatedNumber value={350} prefix="₹" suffix=" Cr" className="tabular-nums" />
                </span>
                <span className="text-[10px] text-stone-500 mt-0.5">Year 3</span>
              </div>

              {/* Labels */}
              <span className="absolute bottom-2 text-xs text-stone-400">
                India Location-Based Services 2025
              </span>
            </div>
          </SectionItem>

          {/* Supporting stat rail */}
          <div className="grid grid-cols-2 gap-4">
            {supportingStats.map((stat, i) => (
              <SectionItem key={i}>
                <div className="rounded-xl border border-stone-200/80 bg-white/70 p-5">
                  <div className="text-2xl font-bold tracking-tight text-stone-800">
                    <AnimatedNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.value % 1 !== 0 ? 1 : 0}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-stone-500 leading-snug">{stat.label}</p>
                </div>
              </SectionItem>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
