"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { PROJECTS } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="mb-10"
        >
          <h2 className="font-space-grotesk text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Projects
          </h2>
          <p className="mt-2 text-[#94A3B8]">
            Selected work — click any card to explore live.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
                delay: index * 0.06,
              }}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E293B]/50 backdrop-blur-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-[#06B6D4] hover:glow-cyan"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0B0F19]/60">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-400 ease-in-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-space-grotesk text-lg font-semibold text-[#F8FAFC]">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#94A3B8] transition-all duration-300 ease-in-out group-hover:rotate-45 group-hover:text-[#06B6D4]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                    {project.description}
                  </p>
                  <span className="mt-4 text-xs font-semibold tracking-wider text-[#06B6D4] uppercase">
                    View Project
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
