"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { NAV_ITEMS } from "@/lib/data";
import { useScrollNavbar } from "@/hooks/useScrollNavbar";

export function Navbar() {
  const scrolled = useScrollNavbar();
  const [activeId, setActiveId] = useState("home");
  const [hoverId, setHoverId] = useState<string | null>(null);

  const highlightId = hoverId ?? activeId;

  const syncActiveFromScroll = useCallback(() => {
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight - scrollBottom < 100) {
      setActiveId("contact");
      return;
    }

    const navOffset = 120;
    let active = NAV_ITEMS[0].id;

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const sectionTop = el.offsetTop - navOffset;
      if (window.scrollY >= sectionTop) {
        active = item.id;
      }
    }

    setActiveId(active);
  }, []);

  useEffect(() => {
    syncActiveFromScroll();
    window.addEventListener("scroll", syncActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncActiveFromScroll);
  }, [syncActiveFromScroll]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 z-50 -translate-x-1/2"
    >
      <nav
        className={`flex items-center gap-1 rounded-full border border-white/10 px-2 py-2 transition-all duration-400 ease-in-out sm:gap-2 sm:px-3 ${
          scrolled ? "glass-navbar-scrolled py-1.5" : "glass-navbar"
        }`}
      >
        <Link
          href="#home"
          className="font-space-grotesk flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#06B6D4]/15 text-sm font-bold text-[#06B6D4] glow-cyan sm:h-10 sm:w-10"
          aria-label="Home"
        >
          A
        </Link>

        <ul className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="relative">
              <Link
                href={item.href}
                onMouseEnter={() => setHoverId(item.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => setActiveId(item.id)}
                className={`relative block rounded-full px-3 py-2 pb-3 text-sm font-medium transition-colors duration-300 ease-in-out sm:px-4 ${
                  highlightId === item.id
                    ? "text-[#06B6D4]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
                {highlightId === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-[#06B6D4] glow-cyan sm:right-4 sm:left-4"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
