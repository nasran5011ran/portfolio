"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { personalInfo, socialLinks } from "@/lib/data";
import { socialIconMap } from "@/lib/icons";

const contactDetails = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: "tel:0926274393" },
  { icon: MapPin, label: "Location", value: personalInfo.location, href: undefined },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString() ?? "";
    const email = formData.get("email")?.toString() ?? "";
    const subject = formData.get("subject")?.toString() ?? "";
    const message = formData.get("message")?.toString() ?? "";

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", personalInfo.email);
    gmailUrl.searchParams.set("su", subject);
    gmailUrl.searchParams.set("body", body);

    // Opens Gmail's compose window in a new tab, pre-filled with the message.
    window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="pointer-events-none absolute inset-0 bg-aurora-gradient opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Let's talk"
          title="Get In Touch"
          description="สนใจร่วมงานหรือมีโปรเจกต์ที่อยากพูดคุย ติดต่อได้ทุกช่องทางด้านล่าง"
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-5">
            {contactDetails.map((detail, i) => (
              <Reveal key={detail.label} type="left" delay={i * 0.08}>
                <GlassCard className="flex items-center gap-4 p-5" glowColor="primary">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary-light">
                    <detail.icon size={18} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/40">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-1 block text-sm font-medium text-white/85 hover:text-primary-light"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-sm font-medium text-white/85">
                        {detail.value}
                      </span>
                    )}
                  </span>
                </GlassCard>
              </Reveal>
            ))}

            <Reveal type="left" delay={0.3}>
              <GlassCard className="p-5" glowColor="accent">
                <span className="block text-xs uppercase tracking-wider text-white/40">
                  Follow me
                </span>
                <div className="mt-4 flex items-center gap-3">
                  {socialLinks.map((social) => {
                    const Icon = socialIconMap[social.icon];
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-white hover:shadow-glow"
                      >
                        <Icon size={15} />
                      </a>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>
          </div>

          <Reveal type="right">
            <GlassCard className="p-6 sm:p-8" glowColor="secondary">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="text-accent" size={40} />
                  <p className="mt-4 font-heading text-lg font-semibold text-white">
                    เปิด Gmail ให้แล้ว!
                  </p>
                  <p className="mt-2 text-sm text-white/55">
                    หน้าต่างส่งอีเมลเปิดขึ้นในแท็บใหม่ กดส่งที่นั่นเพื่อยืนยันการส่งข้อความ
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-wider text-white/40">
                        Name
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-primary/60"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-wider text-white/40">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-primary/60"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-wider text-white/40">
                      Subject
                    </label>
                    <input
                      required
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-primary/60"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-wider text-white/40">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      name="message"
                      placeholder="Tell me about your project..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-primary/60"
                    />
                  </div>

                  <MagneticButton type="submit" className="mt-2 self-start">
                    {loading ? "Sending..." : "Send Message"} <Send size={15} />
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
