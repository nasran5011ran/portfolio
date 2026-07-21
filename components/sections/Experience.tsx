"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Where I've contributed"
          title="Experience & Activity"
          description="กิจกรรมและประสบการณ์ที่ได้ร่วมพัฒนาและเรียนรู้นอกห้องเรียน"
        />

        <div className="relative mt-16">
          <div className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-primary via-secondary to-accent/40 sm:left-1/2" />

          <div className="flex flex-col gap-10">
            {experience.map((item, i) => (
              <div
                key={item.id}
                className={`relative flex flex-col gap-6 sm:flex-row ${
                  i % 2 === 1 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-0 top-1 z-10 sm:left-1/2 sm:-translate-x-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-surface text-primary-light shadow-glow"
                  >
                    <Briefcase size={16} />
                  </motion.div>
                </div>

                <div className="ml-16 sm:ml-0 sm:w-1/2" />

                <Reveal
                  type={i % 2 === 0 ? "right" : "left"}
                  className="ml-16 sm:ml-0 sm:w-1/2"
                >
                  <GlassCard className="p-6" glowColor="secondary">
                    <span className="text-xs font-medium uppercase tracking-wider text-accent">
                      {item.period}
                    </span>
                    <h3 className="mt-2 font-heading text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">
                      {item.description}
                    </p>
                  </GlassCard>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
