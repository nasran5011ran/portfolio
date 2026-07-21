import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal type="up">
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">
          <span className="h-[2px] w-6 bg-gradient-to-r from-primary to-accent" />
          {eyebrow}
        </span>
        <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-white/55">{description}</p>
        )}
      </div>
    </Reveal>
  );
}
