"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Target, User } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalInfo } from "@/lib/data";

const infoItems = [
  { icon: User, label: "อายุ", value: `${personalInfo.age} ปี` },
  { icon: MapPin, label: "ที่อยู่", value: personalInfo.location },
  { icon: GraduationCap, label: "การศึกษา", value: personalInfo.education },
  { icon: Target, label: "เป้าหมาย", value: "Full Stack Developer มืออาชีพ" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Get to know me" title="About Me" />

        <div className="mt-16 grid grid-cols-1 items-start gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal type="left">
            <GlassCard className="p-3" glowColor="secondary">
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src="/images/profile.jpg"
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              </div>
            </GlassCard>
          </Reveal>

          <div>
            <Reveal type="up">
              <p className="text-base leading-relaxed text-white/65">{personalInfo.about}</p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {infoItems.map((item, i) => (
                <Reveal key={item.label} type="up" delay={i * 0.08}>
                  <GlassCard hoverLift className="flex items-start gap-4 p-5" glowColor="primary">
                    <motion.span
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary-light"
                    >
                      <item.icon size={18} />
                    </motion.span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-white/40">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-white/85">
                        {item.value}
                      </span>
                    </span>
                  </GlassCard>
                </Reveal>
              ))}
            </div>

            <Reveal type="up" delay={0.3} className="mt-6">
              <GlassCard className="p-5" glowColor="accent">
                <p className="text-xs uppercase tracking-wider text-white/40">Career Goal</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {personalInfo.careerGoal}
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
