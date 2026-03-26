"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HypeScoreProps {
  score: number; // 1-100
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function HypeScore({ score, size = "md", className }: HypeScoreProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeConfig = {
    sm: { container: "h-12 w-12", text: "text-xs", strokeWidth: 3, radius: 20 },
    md: { container: "h-16 w-16", text: "text-sm", strokeWidth: 3.5, radius: 27 },
    lg: { container: "h-20 w-20", text: "text-base", strokeWidth: 4, radius: 34 },
  };

  const config = sizeConfig[size];
  const circumference = 2 * Math.PI * config.radius;
  const progress = (score / 100) * circumference;

  const getColor = (score: number) => {
    if (score >= 90) return "text-neon";
    if (score >= 75) return "text-violet-light";
    if (score >= 50) return "text-amber-400";
    return "text-muted";
  };

  return (
    <div className={cn("relative inline-flex items-center justify-center", config.container, className)}>
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 72 72">
        <circle
          cx="36"
          cy="36"
          r={config.radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={config.strokeWidth}
          className="text-border"
        />
        <motion.circle
          cx="36"
          cy="36"
          r={config.radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={config.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{
            strokeDashoffset: circumference - progress,
          }}
          viewport={{ once: true }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 1, ease: "easeOut" }
          }
          className={getColor(score)}
        />
      </svg>
      <span className={cn("font-bold", config.text, getColor(score))}>
        {score}
      </span>
    </div>
  );
}
