"use client";

import { useState, useEffect } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";

interface Segment {
  id: string;
  name: string;
  icon: string;
  intentScore: number;
  adCreative: string;
  predictedWalkInProb: number;
}

const segments: Segment[] = [
  {
    id: "commuters",
    name: "Daily Commuters",
    icon: "🚗",
    intentScore: 78,
    adCreative: "⚡ 15-Min Quick Grab & Go Offer at City Center Store!",
    predictedWalkInProb: 18.5,
  },
  {
    id: "competitors",
    name: "Competitor Visitors",
    icon: "🏬",
    intentScore: 92,
    adCreative: "🔥 Why pay more? Show your competitor bill for 25% OFF today!",
    predictedWalkInProb: 28.4,
  },
  {
    id: "loyalists",
    name: "VIP Loyalists",
    icon: "⭐",
    intentScore: 96,
    adCreative: "🎁 Exclusive Member Perk waiting at your nearest outlet!",
    predictedWalkInProb: 42.1,
  },
  {
    id: "high_intent",
    name: "High-Intent Shoppers",
    icon: "🛍️",
    intentScore: 88,
    adCreative: "📍 You're 200m away! Claim your instant ₹200 store voucher.",
    predictedWalkInProb: 34.0,
  },
];

export function GeoFenceSimulator() {
  const [selectedSegment, setSelectedSegment] = useState<Segment>(segments[1]);
  const [radius, setRadius] = useState<number>(300);
  const [aiPrediction, setAiPrediction] = useState<boolean>(true);
  const [logs, setLogs] = useState<string[]>([
    "System Initialized · Active Zone #148 (Gandhinagar Retail Hub)",
    "ML Model Loaded: XGBoost + Geospatial Spatio-Temporal Classifier v2.4",
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [attributionCount, setAttributionCount] = useState(148);

  const simulateWalkIn = () => {
    setIsSimulating(true);
    const time = new Date().toLocaleTimeString();
    const newLog = `[${time}] 🎯 ATTRIBUTION CONFIRMED: User #USR-${Math.floor(
      1000 + Math.random() * 9000
    )} walked into Zone #148 after 14 mins of ad impression! (Probability: ${(
      selectedSegment.predictedWalkInProb * (aiPrediction ? 1.4 : 1.0)
    ).toFixed(1)}%)`;

    setLogs((prev) => [newLog, ...prev.slice(0, 5)]);
    setAttributionCount((prev) => prev + 1);

    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  const calculatedReach = Math.round((radius * radius * 0.42 * (selectedSegment.intentScore / 100)) / 10) * 10;
  const calculatedProbability = (
    selectedSegment.predictedWalkInProb * (aiPrediction ? 1.35 : 1.0)
  ).toFixed(1);

  return (
    <div className="w-full rounded-3xl border border-violet-200/80 bg-white/90 p-6 md:p-8 shadow-xl shadow-violet-500/5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 mb-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            LIVE INTERACTIVE ENGINE DEMO
          </div>
          <h3 className="font-display text-xl md:text-2xl font-bold text-stone-900">
            Simulate QUANTIFYRE IRIS Geo-Fence Target
          </h3>
          <p className="text-xs text-stone-500">
            Select a target audience segment and adjust radius to watch AI prediction &amp; dynamic creative adaptation in real time.
          </p>
        </div>

        <button
          onClick={simulateWalkIn}
          disabled={isSimulating}
          className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-orange-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {isSimulating ? "Processing Attribution..." : "⚡ Trigger Walk-in Event"}
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Segment Selector */}
          <div>
            <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-3">
              1. Choose Audience Segment:
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {segments.map((seg) => (
                <button
                  key={seg.id}
                  onClick={() => setSelectedSegment(seg)}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                    selectedSegment.id === seg.id
                      ? "border-violet-600 bg-violet-50/80 text-violet-900 shadow-sm"
                      : "border-stone-200/80 bg-stone-50/50 text-stone-600 hover:border-stone-300"
                  }`}
                >
                  <span className="text-lg">{seg.icon}</span>
                  <div>
                    <div className="font-bold">{seg.name}</div>
                    <div className="text-[10px] text-stone-400">Intent: {seg.intentScore}%</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Radius Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-stone-700 mb-2">
              <span>2. Geo-Fence Radius:</span>
              <span className="text-violet-600 font-mono text-sm">{radius} meters</span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
            />
            <div className="flex justify-between text-[10px] text-stone-400 mt-1">
              <span>100m (Hyper-local)</span>
              <span>500m (Neighborhood)</span>
              <span>1.5km (City Hub)</span>
            </div>
          </div>

          {/* AI Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-violet-50/40 p-3.5">
            <div>
              <span className="text-xs font-bold text-stone-800 block">AI Predictive Engine:</span>
              <span className="text-[10px] text-stone-500">Enable spatio-temporal ML intent scoring</span>
            </div>
            <button
              onClick={() => setAiPrediction(!aiPrediction)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                aiPrediction ? "bg-violet-600" : "bg-stone-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  aiPrediction ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Column: Visual Map Simulation & Output */}
        <div className="lg:col-span-7 space-y-4">
          {/* Simulated Map Display */}
          <div className="relative rounded-2xl border border-stone-200 bg-stone-900 p-6 overflow-hidden min-h-[220px] flex flex-col justify-between">
            {/* Background Radar Grid */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#7C3AED_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Pulsing Concentric Zone Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div
                className="rounded-full border-2 border-violet-500/60 bg-violet-500/10 animate-ping"
                style={{
                  width: `${Math.min(240, radius / 4)}px`,
                  height: `${Math.min(240, radius / 4)}px`,
                }}
              />
              <div
                className="absolute inset-0 rounded-full border border-orange-400/80"
                style={{
                  width: `${Math.min(240, radius / 4)}px`,
                  height: `${Math.min(240, radius / 4)}px`,
                }}
              />
            </div>

            {/* Center Store Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="h-6 w-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs shadow-lg shadow-orange-500/50 animate-bounce">
                📍
              </div>
              <span className="text-[10px] font-mono font-bold text-white bg-stone-800/90 px-2 py-0.5 rounded mt-1">
                Store #148
              </span>
            </div>

            {/* Top Bar Stats */}
            <div className="relative z-10 flex justify-between items-center text-xs font-mono text-stone-300">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                GEO-FENCE ACTIVE ({radius}m)
              </span>
              <span className="text-violet-400 font-bold">
                {selectedSegment.name}
              </span>
            </div>

            {/* Dynamic Ad Preview Box */}
            <div className="relative z-10 my-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4">
              <div className="text-[10px] font-bold text-orange-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                <span>✨ Dynamic Creative Auto-Generated for {selectedSegment.name}:</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {selectedSegment.adCreative}
              </p>
            </div>

            {/* Live Metrics Rail */}
            <div className="relative z-10 grid grid-cols-3 gap-2 pt-2 border-t border-stone-800 font-mono text-center">
              <div>
                <div className="text-[10px] text-stone-400">Target Reach</div>
                <div className="text-sm font-bold text-white">{calculatedReach} Users</div>
              </div>
              <div>
                <div className="text-[10px] text-stone-400">Walk-in Probability</div>
                <div className="text-sm font-bold text-emerald-400">{calculatedProbability}%</div>
              </div>
              <div>
                <div className="text-[10px] text-stone-400">Proven Lifts</div>
                <div className="text-sm font-bold text-violet-400">
                  {aiPrediction ? "2.5× Baseline" : "1.0× Standard"}
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Terminal Log */}
          <div className="rounded-xl bg-stone-950 p-4 font-mono text-xs text-stone-300 border border-stone-800 h-28 overflow-y-auto space-y-1">
            <div className="text-[10px] text-stone-500 uppercase tracking-widest border-b border-stone-800 pb-1 mb-2 flex justify-between">
              <span>Attribution Terminal</span>
              <span>Total Logged: {attributionCount}</span>
            </div>
            {logs.map((log, i) => (
              <div key={i} className={i === 0 ? "text-emerald-400 font-bold" : "text-stone-400"}>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
