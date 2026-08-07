"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";

const features = [
  "AI Prediction Engine",
  "Walk-in Attribution",
  "Dynamic Ad Optimization",
  "Auto Audience Segmentation",
  "Built for India Market",
  "Multi-Platform (Meta+Google)",
];

type Status = "yes" | "no" | "partial";

const competitors: { name: string; values: Status[] }[] = [
  { name: "MapmyIndia", values: ["no", "no", "no", "no", "yes", "no"] },
  { name: "Google Ads", values: ["no", "no", "no", "no", "no", "partial"] },
  { name: "Bluedot", values: ["partial", "no", "no", "partial", "no", "no"] },
  { name: "QUANTIFYRE IRIS", values: ["yes", "yes", "yes", "yes", "yes", "yes"] },
];

function StatusIcon({ status }: { status: Status }) {
  if (status === "yes") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-100">
        <svg className="h-3.5 w-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }
  if (status === "partial") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-100">
        <svg className="h-3.5 w-3.5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" d="M8 12h8" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-50">
      <svg className="h-3.5 w-3.5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </span>
  );
}

export function CompetitiveAdvantage() {
  const irisIndex = competitors.length - 1;

  return (
    <SectionWrapper id="competitive" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            Competitive Advantage
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            The only all-in-one AI platform.
          </h2>
        </SectionItem>

        <SectionItem className="mt-12">
          <div className="overflow-x-auto rounded-2xl border border-stone-200/80 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100">
                  <th className="px-5 py-4 text-left font-semibold text-stone-500 text-xs uppercase tracking-wider">
                    Feature
                  </th>
                  {competitors.map((comp, i) => (
                    <th
                      key={comp.name}
                      className={`px-5 py-4 text-center font-semibold text-xs uppercase tracking-wider ${
                        i === irisIndex
                          ? "bg-violet-50/80 text-violet-700 border-x border-violet-100"
                          : "text-stone-500"
                      }`}
                    >
                      {i === irisIndex && (
                        <span className="inline-block mb-1 rounded-full bg-violet-600 px-2 py-0.5 text-[10px] text-white font-bold tracking-wide">
                          US
                        </span>
                      )}
                      <br />
                      {comp.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, fi) => (
                  <tr
                    key={feature}
                    className={`border-b border-stone-50 ${fi % 2 === 0 ? "" : "bg-stone-25"}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-stone-700">{feature}</td>
                    {competitors.map((comp, ci) => (
                      <td
                        key={comp.name}
                        className={`px-5 py-3.5 text-center ${
                          ci === irisIndex
                            ? "bg-violet-50/60 border-x border-violet-100/60"
                            : ""
                        }`}
                      >
                        <div className="flex justify-center">
                          <StatusIcon status={comp.values[fi]} />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-sm text-stone-500 italic max-w-2xl mx-auto">
            India&apos;s only AI-native platform combining Predictive Targeting + Walk-in Attribution + Multi-Platform Automation.
          </p>
        </SectionItem>
      </div>
    </SectionWrapper>
  );
}
