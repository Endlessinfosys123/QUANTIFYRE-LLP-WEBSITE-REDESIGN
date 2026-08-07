"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { Chip } from "@/components/ui/chip";

const tiers = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/location/month",
    popular: false,
    features: [
      "Basic Geo-Fencing",
      "Standard Analytics",
      "Campaign Dashboard",
      "Email Support",
    ],
  },
  {
    name: "AI Suite",
    price: "₹14,999",
    period: "/location/month",
    popular: true,
    features: [
      "Predictive Targeting AI",
      "Walk-in Attribution",
      "Dynamic Ad Optimization",
      "Auto Segmentation",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    popular: false,
    features: [
      "Full API Access",
      "White-label",
      "Dedicated Account Mgr",
      "Custom Integrations",
      "SLA Guarantee",
    ],
  },
];

export function Pricing() {
  return (
    <SectionWrapper id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            Business Model
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            3-tier B2B SaaS pricing.
          </h2>
        </SectionItem>

        <div className="mt-12 grid gap-6 md:grid-cols-3 items-stretch">
          {tiers.map((tier, i) => (
            <SectionItem key={i}>
              <div
                className={`relative h-full rounded-2xl border p-7 transition-all ${
                  tier.popular
                    ? "border-violet-300 bg-white shadow-xl shadow-violet-500/10 scale-[1.03] z-10"
                    : "border-stone-200/80 bg-white/70"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Chip variant="orange" size="sm">
                      MOST POPULAR
                    </Chip>
                  </div>
                )}
                <h3 className="font-display text-lg font-bold text-stone-900 mt-2">
                  {tier.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-stone-900 tabular-nums">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-sm text-stone-400">{tier.period}</span>
                  )}
                </div>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-stone-600">
                      <svg
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-violet-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionItem>
          ))}
        </div>

        {/* Footer strip */}
        <SectionItem>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-center">
            <Chip variant="gold" size="md">
              Revenue Goal: ₹4.2 Crore ARR
            </Chip>
            <Chip variant="gold" size="md">
              300+ Clients by Year 3
            </Chip>
            <Chip variant="gold" size="md">
              LTV:CAC = 5:1
            </Chip>
            <Chip variant="gold" size="md">
              Break-even: Month 18–20
            </Chip>
          </div>
        </SectionItem>
      </div>
    </SectionWrapper>
  );
}
