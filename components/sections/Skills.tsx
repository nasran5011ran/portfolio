"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { skillCategories } from "@/lib/data";
import { skillIconMap } from "@/lib/icons";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="pointer-events-none absolute inset-0 bg-aurora-gradient opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What I work with"
          title="Skills & Technologies"
          description="เครื่องมือและเทคโนโลยีที่ผมใช้สร้างสรรค์ผลิตภัณฑ์ดิจิทัลตั้งแต่ต้นจนจบ"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillCategories.map((category, catIndex) => (
            <Reveal key={category.title} type="up" delay={catIndex * 0.1}>
              <GlassCard className="p-6 sm:p-8" glowColor="primary">
                <h3 className="font-heading text-lg font-semibold text-white">
                  {category.title}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {category.skills.map((skill, i) => {
                    const Icon = skillIconMap[skill.icon];
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        whileHover={{ y: -4 }}
                        className="group relative rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-primary/40"
                      >
                        <div className="flex items-center gap-3">
                          <motion.span
                            whileHover={{ rotate: 12, scale: 1.15 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-white/80 shadow-sm transition-colors duration-300 group-hover:text-primary-light group-hover:shadow-glow"
                          >
                            {Icon ? <Icon size={17} /> : null}
                          </motion.span>
                          <span className="text-sm font-medium text-white/85">
                            {skill.name}
                          </span>
                        </div>

                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                          />
                        </div>

                        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-surface px-2 py-1 text-[10px] font-medium text-white/70 opacity-0 shadow-glass transition-opacity duration-300 group-hover:opacity-100">
                          {skill.level}%
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
