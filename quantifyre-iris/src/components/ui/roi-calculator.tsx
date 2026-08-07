"use client";

import { useState } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";

export function RoiCalculator() {
  const [adSpend, setAdSpend] = useState<number>(200000); // ₹2 Lakhs default
  const [storeCount, setStoreCount] = useState<number>(5);

  // Formulas based on pitch deck stats:
  // Baseline wasted spend: ~80%
  // QUANTIFYRE IRIS saves 80% of wasted budget via predictive targeting + proves 2.5x walk-in lift.
  const monthlyWastedSaved = Math.round(adSpend * 0.65);
  const baselineWalkIns = Math.round((adSpend / 150) * storeCount);
  const extraWalkIns = Math.round(baselineWalkIns * 1.5); // 2.5x lift => 1.5x additional
  const projectedRevenueLift = Math.round(extraWalkIns * 450); // ₹450 average order value estimate

  return (
    <div className="w-full rounded-3xl border border-stone-200/80 bg-gradient-to-br from-white via-stone-50/60 to-violet-50/30 p-6 md:p-10 shadow-xl shadow-stone-900/5">
      <div className="mx-auto max-w-3xl text-center mb-8">
        <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-600 mb-2">
          INVESTOR ROI CALCULATOR
        </span>
        <h3 className="font-display text-2xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
          Calculate Your Client&apos;s Return Lift
        </h3>
        <p className="mt-2 text-sm text-stone-500">
          See how QUANTIFYRE IRIS transforms wasted ad spend into proven walk-in revenue.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-center">
        {/* Sliders Input */}
        <div className="lg:col-span-6 space-y-6 bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
          {/* Ad Spend Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-stone-700 mb-2">
              <span>Monthly Digital Ad Spend:</span>
              <span className="text-violet-600 font-mono text-base font-extrabold">
                ₹{(adSpend / 100000).toFixed(1)} Lakhs
              </span>
            </div>
            <input
              type="range"
              min="50000"
              max="2000000"
              step="50000"
              value={adSpend}
              onChange={(e) => setAdSpend(Number(e.target.value))}
              className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
            />
            <div className="flex justify-between text-[10px] text-stone-400 mt-1">
              <span>₹50K</span>
              <span>₹10 Lakhs</span>
              <span>₹20 Lakhs</span>
            </div>
          </div>

          {/* Store Count Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-stone-700 mb-2">
              <span>Retail Outlets / Locations:</span>
              <span className="text-orange-500 font-mono text-base font-extrabold">
                {storeCount} Stores
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={storeCount}
              onChange={(e) => setStoreCount(Number(e.target.value))}
              className="w-full h-2.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-[10px] text-stone-400 mt-1">
              <span>1 Store</span>
              <span>25 Stores</span>
              <span>50 Stores</span>
            </div>
          </div>
        </div>

        {/* Calculated Results */}
        <div className="lg:col-span-6 space-y-4">
          {/* Card 1: Wasted Spend Saved */}
          <div className="rounded-2xl border border-violet-200 bg-violet-600 text-white p-5 shadow-lg shadow-violet-500/20 flex justify-between items-center">
            <div>
              <span className="text-[11px] font-semibold text-violet-200 uppercase tracking-wider block">
                Wasted Ad Budget Recovered
              </span>
              <span className="text-xs text-violet-100">~65-80% precision targeting efficiency</span>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl md:text-3xl font-extrabold tabular-nums">
                ₹{(monthlyWastedSaved / 100000).toFixed(2)}L
              </div>
              <span className="text-[10px] text-violet-200 font-mono">/ month</span>
            </div>
          </div>

          {/* Card 2: Extra Walk-ins */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider block">
                Additional Proven Walk-ins
              </span>
              <span className="text-xs text-stone-400">Based on 2.5× pilot walk-in lift</span>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl font-extrabold text-stone-900 tabular-nums">
                +<AnimatedNumber value={extraWalkIns} />
              </div>
              <span className="text-[10px] text-stone-400 font-mono">visits / month</span>
            </div>
          </div>

          {/* Card 3: Projected Revenue Lift */}
          <div className="rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-500 to-amber-500 text-white p-5 shadow-lg shadow-orange-500/20 flex justify-between items-center">
            <div>
              <span className="text-[11px] font-semibold text-orange-100 uppercase tracking-wider block">
                Projected Monthly Revenue Lift
              </span>
              <span className="text-xs text-orange-100">Directly attributable to IRIS campaign</span>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl md:text-3xl font-extrabold tabular-nums">
                +₹{(projectedRevenueLift / 100000).toFixed(2)}L
              </div>
              <span className="text-[10px] text-orange-100 font-mono">/ month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
