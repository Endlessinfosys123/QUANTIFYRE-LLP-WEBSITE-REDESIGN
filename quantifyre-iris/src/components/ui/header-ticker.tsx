"use client";

import { useState, useEffect } from "react";
import { Chip } from "@/components/ui/chip";

export function HeaderTicker() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const items = [
    "⚡ DPIIT Recognized · DIPP165942",
    "📍 148 Active Geo-Zones Live",
    "📈 2.5× Walk-in Lift Proven",
    "💰 Seeking ₹30L Seed Investment",
    "🚀 3 Anchor Clients in Closed Beta",
    "🎯 LTV:CAC = 5:1",
    "📊 +40% Marketing ROI Lift",
  ];

  return (
    <>
      {/* Top Banner Marquee */}
      <div className="w-full bg-stone-900 text-stone-300 py-1.5 px-4 overflow-hidden border-b border-stone-800 text-xs font-mono select-none">
        <div className="flex animate-marquee whitespace-nowrap gap-8 items-center">
          {items.concat(items).map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-2">
              <span className="text-violet-400 font-bold">•</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Floating Glass Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-violet-600 flex items-center justify-center text-white font-black font-display text-sm group-hover:scale-105 transition-transform shadow-md shadow-violet-500/20">
              Q
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-stone-900 tracking-tight text-base leading-none">
                QUANTIFYRE <span className="text-violet-600">IRIS</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-stone-400 uppercase">
                Geo-Fencing AI
              </span>
            </div>
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-stone-600">
            <a href="#problem" className="hover:text-violet-600 transition-colors">
              Problem
            </a>
            <a href="#solution" className="hover:text-violet-600 transition-colors">
              Solution
            </a>
            <a href="#demo" className="hover:text-violet-600 transition-colors flex items-center gap-1 text-violet-600">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
              Live Demo
            </a>
            <a href="#traction" className="hover:text-violet-600 transition-colors">
              Traction
            </a>
            <a href="#calculator" className="hover:text-violet-600 transition-colors">
              ROI Calculator
            </a>
            <a href="#pricing" className="hover:text-violet-600 transition-colors">
              Pricing
            </a>
            <a href="#financials" className="hover:text-violet-600 transition-colors">
              Financials
            </a>
            <a href="#funding" className="hover:text-violet-600 transition-colors">
              Raise (₹30L)
            </a>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:contact.quantifyrellp@gmail.com?subject=QUANTIFYRE%20IRIS%20-%20Investment%20Inquiry"
              className="inline-flex items-center justify-center rounded-full bg-stone-900 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-violet-600 hover:shadow-md hover:shadow-violet-500/20 active:scale-95"
            >
              Investor Inquiry
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
