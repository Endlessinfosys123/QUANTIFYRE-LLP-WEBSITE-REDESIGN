"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { AnimatedNumber } from "./animated-number";

interface StatCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
  className?: string;
}

export function StatCard({
  value,
  prefix = "",
  suffix = "",
  label,
  decimals = 0,
  className = "",
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouse(event: React.MouseEvent) {
    if (!ref.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={`group relative rounded-2xl border border-violet-200/60 bg-white/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-lg hover:shadow-violet-500/5 transition-shadow duration-300 ${className}`}
    >
      <div className="text-3xl md:text-4xl font-bold tracking-tight text-violet-700">
        <AnimatedNumber
          value={value}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
        />
      </div>
      <p className="mt-2 text-sm text-stone-500 font-medium">{label}</p>
    </motion.div>
  );
}
