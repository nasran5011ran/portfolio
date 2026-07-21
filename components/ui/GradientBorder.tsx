import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GradientBorderProps {
  children: ReactNode;
  className?: string;
  rounded?: string;
}

export default function GradientBorder({
  children,
  className,
  rounded = "rounded-2xl",
}: GradientBorderProps) {
  return (
    <div
      className={cn(
        rounded,
        "group relative p-[1px] bg-gradient-to-br from-primary/60 via-secondary/40 to-accent/60",
        "before:absolute before:inset-0 before:-z-10 before:opacity-0 before:blur-xl before:transition-opacity before:duration-500",
        "hover:before:opacity-60",
        className
      )}
    >
      <div className={cn(rounded, "h-full w-full bg-surface")}>{children}</div>
    </div>
  );
}
