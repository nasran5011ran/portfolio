"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
  glowColor?: "primary" | "secondary" | "accent";
}

const glowMap = {
  primary: "hover:shadow-glow",
  secondary: "hover:shadow-glow-purple",
  accent: "hover:shadow-glow-cyan",
};

export default function GlassCard({
  children,
  className,
  hoverLift = true,
  glowColor = "primary",
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl",
        "shadow-glass transition-shadow duration-500",
        glowMap[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
