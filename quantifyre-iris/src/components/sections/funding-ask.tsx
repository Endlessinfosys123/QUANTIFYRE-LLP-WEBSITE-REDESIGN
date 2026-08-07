"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { motion } from "framer-motion";

const fundAllocation = [
  { label: "Product Dev & Team", percent: 40, color: "#7C3AED" },
  { label: "AI Model Training & Data", percent: 35, color: "#F97316" },
  { label: "Server & Cloud Infra", percent: 25, color: "#D4A843" },
];

const milestones = [
  "Complete AI Model MVP & sandbox validation",
  "Go-live with first 10 pilot clients",
  "Full Meta + Google Ads API integration verified",
  "Achieve Product-Market Fit with measurable walk-in attribution",
];

function DonutChart() {
  const size = 220;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {fundAllocation.map((seg, i) => {
          const dashLength = (seg.percent / 100) * circumference;
          const dashGap = circumference - dashLength;
          const offset = cumulative;
          cumulative += dashLength;

          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dashLength} ${dashGap}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-stone-400 font-semibold uppercase tracking-widest">
          Use of
        </span>
        <span className="text-xs text-stone-400 font-semibold uppercase tracking-widest">
          Funds
        </span>
      </div>
    </div>
  );
}

export function FundingAsk() {
  return (
    <SectionWrapper id="funding" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500 mb-3">
            The Ask
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            We&apos;re raising for velocity.
          </h2>
        </SectionItem>

        {/* Hero stat */}
        <SectionItem>
          <div className="mt-12 text-center">
            <div className="inline-flex items-baseline gap-2">
              <span className="font-display text-7xl md:text-8xl font-extrabold tracking-tight">
                <AnimatedNumber
                  value={30}
                  prefix="₹"
                  className="bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent"
                />
              </span>
              <span className="text-2xl md:text-3xl font-bold text-stone-400">Lakhs</span>
            </div>
            <p className="mt-2 text-stone-500">
              Seed Investment · Angel Round · Pre-Revenue · Equity Participation
            </p>
          </div>
        </SectionItem>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 items-start">
          {/* Donut chart + legend */}
          <SectionItem>
            <div className="flex flex-col items-center gap-6">
              <DonutChart />
              <div className="space-y-3 w-full max-w-xs">
                {fundAllocation.map((seg) => (
                  <div key={seg.label} className="flex items-center gap-3">
                    <div
                      className="h-3 w-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="text-sm text-stone-600 flex-1">{seg.label}</span>
                    <span className="text-sm font-bold text-stone-800 tabular-nums">
                      {seg.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SectionItem>

          {/* Milestones + Return */}
          <div>
            {/* Return callout */}
            <SectionItem>
              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 to-orange-50/40 p-6 mb-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-1">
                  Expected Return
                </p>
                <p className="font-display text-4xl font-extrabold tracking-tight text-stone-900">
                  <AnimatedNumber value={8} className="tabular-nums" />–<AnimatedNumber value={12} className="tabular-nums" />× <span className="text-lg font-semibold text-stone-500">in 5 Years</span>
                </p>
              </div>
            </SectionItem>

            {/* Milestones */}
            <SectionItem>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-stone-400 mb-4">
                Key Milestones Funded
              </h3>
            </SectionItem>
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <SectionItem key={i}>
                  <motion.div
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
                      {i + 1}
                    </span>
                    <p className="text-sm text-stone-600 leading-relaxed pt-0.5">{m}</p>
                  </motion.div>
                </SectionItem>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
