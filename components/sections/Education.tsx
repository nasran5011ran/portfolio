"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="pointer-events-none absolute inset-0 bg-aurora-gradient opacity-30" />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="My learning path"
          title="Education"
          description="เส้นทางการศึกษาที่หล่อหลอมพื้นฐานความรู้ด้านเทคโนโลยี"
        />

        <div className="relative mt-16 border-l border-white/10 pl-8">
          {education.map((item, i) => (
            <Reveal key={item.id} type="up" delay={i * 0.12} className="relative mb-10 last:mb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-accent shadow-glow-cyan"
              >
                <GraduationCap size={14} />
              </motion.span>

              <GlassCard className="p-6" glowColor="accent">
                <span className="text-xs font-medium uppercase tracking-wider text-primary-light">
                  {item.period}
                </span>
                <h3 className="mt-2 font-heading text-base font-semibold text-white">
                  {item.school}
                </h3>
                <p className="mt-1 text-sm text-white/60">{item.degree}</p>
                <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/60">
                  {item.detail}
                </span>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
