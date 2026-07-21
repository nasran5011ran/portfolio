"use client";

import { Award, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

// Add certificates here as they are earned — each becomes an animated card automatically.
const certificates: { title: string; issuer: string; year: string }[] = [];

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Recognition"
          title="Certificates"
          description="ใบรับรองและความสำเร็จที่ได้รับจากการเรียนรู้และพัฒนาตนเอง"
        />

        {certificates.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, i) => (
              <Reveal key={cert.title} type="scale" delay={i * 0.08}>
                <GlassCard className="p-6" glowColor="primary">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary-light">
                    <Award size={18} />
                  </span>
                  <h3 className="mt-4 font-heading text-sm font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/50">
                    {cert.issuer} · {cert.year}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal type="up" delay={0.1}>
            <div className="mx-auto mt-16 flex max-w-md flex-col items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.04] text-white/40">
                <Plus size={20} />
              </span>
              <p className="mt-4 text-sm text-white/45">
                ยังไม่มีใบรับรองในระบบ — เพิ่มได้ที่ <code className="text-white/60">lib/data.ts</code> เมื่อได้รับใบรับรองใหม่
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
