"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { SiFiverr, SiWhatsapp } from "react-icons/si";
import { SOCIAL_LINKS } from "@/lib/data";
import type { SocialLink } from "@/types";

const iconMap = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  whatsapp: SiWhatsapp,
  fiverr: SiFiverr,
} as const;

function SocialIcon({ link }: { link: SocialLink }) {
  const Icon = iconMap[link.icon];

  return (
    <a
      href={link.href}
      target={link.icon === "email" ? undefined : "_blank"}
      rel={link.icon === "email" ? undefined : "noopener noreferrer"}
      className="group relative flex flex-col items-center gap-2"
      aria-label={link.label}
    >
      <span className="pointer-events-none absolute -top-10 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#1E293B]/90 px-3 py-1.5 text-xs text-[#F8FAFC] opacity-0 backdrop-blur-md transition-all duration-300 ease-in-out group-hover:-translate-y-1 group-hover:opacity-100">
        {link.label}
      </span>
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#1E293B]/50 text-[#94A3B8] transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:border-[#06B6D4]/50 group-hover:text-[#06B6D4] group-hover:glow-cyan">
        <Icon
          className="h-5 w-5"
          {...(link.icon !== "fiverr" && link.icon !== "whatsapp"
            ? { strokeWidth: 1.5 }
            : {})}
        />
      </span>
      <span className="text-xs text-[#94A3B8] transition-colors duration-300 group-hover:text-[#06B6D4]">
        {link.label}
      </span>
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <h2 className="font-space-grotesk text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Contact
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[#94A3B8]">
            Let&apos;s build something intelligent together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeInOut", delay: 0.1 }}
          className="mt-12 flex flex-wrap items-start justify-center gap-10 sm:gap-14"
        >
          {SOCIAL_LINKS.map((link) => (
            <SocialIcon key={link.id} link={link} />
          ))}
        </motion.div>

        <p className="mt-16 text-sm text-[#94A3B8]/80">
          © {new Date().getFullYear()} Ardy Andhika Haydar · AI-Native Web Developer
        </p>
      </div>
    </section>
  );
}
