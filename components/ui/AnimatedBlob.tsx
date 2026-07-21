import { cn } from "@/lib/utils";

interface AnimatedBlobProps {
  className?: string;
  color?: "primary" | "secondary" | "accent";
  size?: number;
}

const colorMap = {
  primary: "bg-primary/30",
  secondary: "bg-secondary/30",
  accent: "bg-accent/25",
};

export default function AnimatedBlob({
  className,
  color = "primary",
  size = 420,
}: AnimatedBlobProps) {
  return (
    <div
      aria-hidden
      style={{ width: size, height: size }}
      className={cn(
        "pointer-events-none absolute animate-blob rounded-full blur-[100px]",
        colorMap[color],
        className
      )}
    />
  );
}
