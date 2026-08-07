import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChipProps {
  children: ReactNode;
  variant?: "violet" | "orange" | "gold" | "outline";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles = {
  violet:
    "bg-violet-600 text-white shadow-lg shadow-violet-500/20",
  orange:
    "bg-orange-500 text-white shadow-lg shadow-orange-500/20",
  gold:
    "bg-amber-100 text-amber-800 border border-amber-300/60",
  outline:
    "bg-white/60 backdrop-blur-sm text-stone-700 border border-stone-200 shadow-sm",
};

const sizeStyles = {
  sm: "px-3 py-1 text-xs",
  md: "px-4 py-1.5 text-sm",
};

export function Chip({
  children,
  variant = "violet",
  size = "sm",
  className,
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide whitespace-nowrap",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
