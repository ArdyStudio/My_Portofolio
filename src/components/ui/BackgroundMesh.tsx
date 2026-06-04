"use client";

import { motion } from "framer-motion";

const NODES = [
  { x: "12%", y: "18%" },
  { x: "28%", y: "42%" },
  { x: "45%", y: "22%" },
  { x: "62%", y: "38%" },
  { x: "78%", y: "15%" },
  { x: "88%", y: "55%" },
  { x: "18%", y: "72%" },
  { x: "55%", y: "68%" },
  { x: "72%", y: "82%" },
];

export function BackgroundMesh() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#0B0F19]" />
      <div className="absolute -left-1/4 top-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute -right-1/4 bottom-0 h-[480px] w-[480px] rounded-full bg-violet-600/10 blur-[120px]" />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(148,163,184,0.12)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <line
          x1="12%"
          y1="18%"
          x2="45%"
          y2="22%"
          stroke="rgba(6,182,212,0.2)"
          strokeWidth="0.5"
        />
        <line
          x1="45%"
          y1="22%"
          x2="78%"
          y2="15%"
          stroke="rgba(6,182,212,0.15)"
          strokeWidth="0.5"
        />
        <line
          x1="28%"
          y1="42%"
          x2="62%"
          y2="38%"
          stroke="rgba(148,163,184,0.15)"
          strokeWidth="0.5"
        />
        <line
          x1="55%"
          y1="68%"
          x2="72%"
          y2="82%"
          stroke="rgba(139,92,246,0.2)"
          strokeWidth="0.5"
        />
      </svg>

      {NODES.map((node, i) => (
        <motion.span
          key={`${node.x}-${node.y}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#06B6D4]/60"
          style={{ left: node.x, top: node.y }}
          animate={{ opacity: [0.35, 0.9, 0.35], scale: [1, 1.35, 1] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            delay: i * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
