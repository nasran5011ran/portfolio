"use client";

import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMouseMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative rounded-2xl p-[1px]"
    >
      <div
        className={cn(
          "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-60 transition-opacity duration-500 group-hover:opacity-100",
          project.gradient
        )}
      />
      <div className="relative h-full rounded-2xl border border-white/5 bg-surface/90 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "inline-block rounded-full bg-gradient-to-r px-3 py-1 text-[11px] font-medium text-white/90",
              project.gradient
            )}
          >
            {project.year}
          </span>
          <div className="flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white"
              >
                <Github size={14} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live demo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-5 font-heading text-lg font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/55">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/60"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
