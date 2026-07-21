import { Heart } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/data";
import { socialIconMap } from "@/lib/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-surface/60 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="#home" className="font-heading text-lg font-semibold text-white">
            {personalInfo.name}
            <span className="text-primary-light">.</span>
          </a>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-white"
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {year} {personalInfo.name} {personalInfo.lastName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="fill-primary text-primary" /> using Next.js
            &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
