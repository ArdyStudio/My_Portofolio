"use client";

import { motion } from "framer-motion";
import { Brain, Code2, GraduationCap, Sparkles } from "lucide-react";
import { ABOUT_TEXT } from "@/lib/data";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeInOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const staggerGrid = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10"
        >
          <motion.h2
            variants={fade}
            className="font-space-grotesk text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
          >
            About Me
          </motion.h2>
          <motion.p variants={fade} className="mt-2 text-[#94A3B8]">
            Crafting the intersection of clean code and artificial intelligence.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2"
        >
          <motion.article
            variants={fade}
            className="glass-panel col-span-1 rounded-2xl border border-white/10 p-6 md:col-span-2 md:row-span-2 md:p-8"
          >
            <GraduationCap className="mb-4 h-8 w-8 text-[#06B6D4]" strokeWidth={1.5} />
            <h3 className="font-space-grotesk text-xl font-semibold text-[#F8FAFC]">
              Esa Unggul · Teknik Informatika
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              {ABOUT_TEXT}
            </p>
          </motion.article>

          <motion.article
            variants={fade}
            className="glass-panel rounded-2xl border border-white/10 p-6"
          >
            <Code2 className="mb-3 h-7 w-7 text-[#06B6D4]" strokeWidth={1.5} />
            <h3 className="font-space-grotesk text-lg font-semibold">Full-Stack</h3>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Next.js, TypeScript, Tailwind — production-grade interfaces.
            </p>
          </motion.article>

          <motion.article
            variants={fade}
            className="glass-panel rounded-2xl border border-white/10 p-6"
          >
            <Brain className="mb-3 h-7 w-7 text-[#06B6D4]" strokeWidth={1.5} />
            <h3 className="font-space-grotesk text-lg font-semibold">AI-Native</h3>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Vercel AI SDK, streaming UX, intelligent product flows.
            </p>
          </motion.article>

          <motion.article
            variants={fade}
            className="glass-panel col-span-1 rounded-2xl border border-white/10 p-6 md:col-span-2"
          >
            <Sparkles className="mb-3 h-7 w-7 text-[#06B6D4]" strokeWidth={1.5} />
            <h3 className="font-space-grotesk text-lg font-semibold">
              Philosophy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Systems that adapt, learn, and scale — not just pages that look good
              on launch day.
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
