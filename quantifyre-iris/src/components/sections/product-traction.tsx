"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { StatCard } from "@/components/ui/stat-card";
import { GeoFenceSimulator } from "@/components/ui/geo-fence-simulator";

export function ProductTraction() {
  return (
    <SectionWrapper id="traction" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
            Product &amp; Traction
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl max-w-3xl">
            Functional MVP, live &amp; tested.
          </h2>
          <p className="mt-4 text-stone-500 max-w-2xl">
            Pilot results from our closed beta with 3 anchor clients show significant lifts across all key metrics.
          </p>
        </SectionItem>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Dashboard mock */}
          <SectionItem>
            <div className="relative rounded-xl border border-stone-200/80 bg-white shadow-2xl shadow-stone-900/5 overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-stone-100 bg-stone-50/80 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <div className="ml-4 flex-1 rounded-md bg-stone-100 px-3 py-1 text-xs text-stone-400 font-mono">
                  app.quantifyre.io/iris/dashboard
                </div>
              </div>
              {/* Dashboard image */}
              <div className="relative aspect-[16/10]">
                <img
                  src="/images/dashboard-mock.webp"
                  alt="AI Geo-Fence Map · Live Campaign View"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {/* Overlay label */}
                <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-stone-600 shadow-sm border border-stone-100">
                  AI Geo-Fence Map · Live Campaign View
                </div>
              </div>
            </div>
          </SectionItem>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 content-center">
            <SectionItem>
              <StatCard value={2.5} suffix="×" decimals={1} label="Walk-in Rate vs. Baseline" />
            </SectionItem>
            <SectionItem>
              <StatCard value={40} prefix="+" suffix="%" label="Average Marketing ROI Lift" />
            </SectionItem>
            <SectionItem>
              <StatCard value={148} label="Active Zones" />
            </SectionItem>
            <SectionItem>
              <StatCard value={3} label="Anchor Clients — Closed Beta" />
            </SectionItem>
          </div>
        </div>

        {/* Live Interactive Simulator */}
        <div id="demo" className="mt-16">
          <SectionItem>
            <GeoFenceSimulator />
          </SectionItem>
        </div>
      </div>
    </SectionWrapper>
  );
}
