"use client";

import { useEffect, useState, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Chip } from "@/components/ui/chip";

const GeoFenceScene = lazy(() => import("@/components/three/geo-fence-scene"));

export function Hero() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowScene(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToOpportunity = () => {
    const el = document.getElementById("problem");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToDemo = () => {
    const el = document.getElementById("demo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden px-6 py-16"
      style={{ background: "linear-gradient(180deg, #FAFAF9 0%, #F5F3F0 100%)" }}
    >
      {/* Decorative gradient glowing blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[650px] w-[650px] rounded-full bg-violet-400/12 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[550px] w-[550px] rounded-full bg-orange-400/10 blur-3xl" />
      </div>

      {/* Top Floating Badges */}
      <div className="absolute top-6 right-6 z-20 flex flex-col gap-2 items-end">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Chip variant="outline" size="sm">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            DPIIT Recognized · DIPP165942
          </Chip>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Chip variant="orange" size="md">
            Seeking ₹
            <AnimatedNumber value={30} duration={1.2} className="text-lg font-bold" />
            L · Seed / Angel Round
          </Chip>
        </motion.div>
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        {showScene && (
          <Suspense fallback={null}>
            <GeoFenceScene />
          </Suspense>
        )}
      </div>

      {/* Floating Micro Feature Badges */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 max-w-6xl mx-auto z-10">
        {/* Floating Badge 1 - Top Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute top-36 left-6 rounded-2xl border border-stone-200/80 bg-white/80 p-3.5 shadow-lg backdrop-blur-md flex items-center gap-3"
        >
          <div className="h-8 w-8 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600 font-bold text-sm">
            ⚡
          </div>
          <div>
            <div className="text-xs font-bold text-stone-800">Predictive ML Engine</div>
            <div className="text-[10px] text-stone-400 font-mono">Precision: 94.2% Intent</div>
          </div>
        </motion.div>

        {/* Floating Badge 2 - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="absolute bottom-24 left-10 rounded-2xl border border-stone-200/80 bg-white/80 p-3.5 shadow-lg backdrop-blur-md flex items-center gap-3"
        >
          <div className="h-8 w-8 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
            📍
          </div>
          <div>
            <div className="text-xs font-bold text-stone-800">148 Active Geo-Zones</div>
            <div className="text-[10px] text-stone-400 font-mono">Gandhinagar &amp; Ahmd</div>
          </div>
        </motion.div>

        {/* Floating Badge 3 - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-28 right-10 rounded-2xl border border-stone-200/80 bg-white/80 p-3.5 shadow-lg backdrop-blur-md flex items-center gap-3"
        >
          <div className="h-8 w-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm">
            📈
          </div>
          <div>
            <div className="text-xs font-bold text-stone-800">2.5× Walk-in Lift</div>
            <div className="text-[10px] text-stone-400 font-mono">Proven in Closed Beta</div>
          </div>
        </motion.div>
      </div>

      {/* Main Center Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/80 px-4 py-1.5 text-xs font-bold text-violet-700 mb-6 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-violet-600 animate-ping" />
            INDIA&apos;S ONLY PREDICTIVE GEO-FENCING SaaS
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-stone-900 sm:text-6xl md:text-7xl lg:text-8xl">
            The Geo-Fencing
            <br />
            <span className="bg-gradient-to-r from-violet-600 via-violet-500 to-orange-500 bg-clip-text text-transparent">
              AI Engine
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-stone-500 md:text-xl font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          AI-Powered Location Targeting That Proves Its Value.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <button
            onClick={scrollToOpportunity}
            className="group relative inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-500/30 active:scale-[0.98]"
          >
            View the Opportunity
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          <button
            onClick={scrollToDemo}
            className="group relative inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-stone-700 shadow-sm transition-all hover:border-violet-300 hover:bg-white hover:text-violet-600 active:scale-[0.98]"
          >
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-ping" />
            Interactive Engine Demo
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold text-stone-400 tracking-widest uppercase">SCROLL TO EXPLORE</span>
          <div className="h-6 w-[1.5px] bg-gradient-to-b from-violet-500 to-transparent animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
