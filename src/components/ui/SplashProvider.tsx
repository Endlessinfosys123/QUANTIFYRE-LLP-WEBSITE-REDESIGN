"use client";

import { AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { SplashScreen } from "@/components/ui/SplashScreen";

export function SplashProvider({ 
  children,
  config 
}: { 
  children: React.ReactNode;
  config?: Record<string, any>;
}) {
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    // Only show splash screen once per session and only on root page
    if (pathname === "/" && typeof window !== "undefined") {
      const hasShown = sessionStorage.getItem("hasShownSplash");
      if (!hasShown) {
        setShowSplash(true);
        document.body.style.overflow = "hidden";
        return;
      }
    }
    document.body.style.overflow = "";
  }, [pathname]);

  const handleComplete = useCallback(() => {
    setShowSplash(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("hasShownSplash", "true");
    }
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash" onComplete={handleComplete} />}
      </AnimatePresence>
      <div>
        {children}
      </div>
    </>
  );
}
