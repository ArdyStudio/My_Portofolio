"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-28 px-6 pb-20 pt-32 lg:px-12 lg:pt-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="order-2 lg:order-1"
        >
          <h1 className="font-space-grotesk text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            Ardy Andhika Haydar
          </h1>
          <p className="mt-4 text-xl text-[#94A3B8]">| AI-Native Web Developer |</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            Engineering intelligent web ecosystems at the intersection of clean
            architecture, motion design, and AI-native workflows.
          </p>
          <Link
            href="#projects"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#06B6D4] px-8 py-3.5 text-sm font-semibold text-[#0B0F19] transition-transform duration-300 ease-in-out hover:scale-105 glow-cyan"
          >
            View Projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <div
              className="absolute inset-0 scale-110 animate-pulse rounded-3xl bg-[#06B6D4]/25 blur-3xl"
              aria-hidden
            />
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#06B6D4]/40 via-violet-500/20 to-transparent opacity-80 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 p-1 glow-cyan-strong">
              <Image
                src="/MyFoto.jpeg"
                alt="Ardy Andhika Haydar — professional portrait"
                width={400}
                height={400}
                priority
                className="h-72 w-72 rounded-[1.35rem] object-cover sm:h-80 sm:w-80"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
