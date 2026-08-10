"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 80, y: 60 }, { x: 220, y: 40 }, { x: 360, y: 90 },
  { x: 520, y: 50 }, { x: 660, y: 100 }, { x: 800, y: 55 },
  { x: 940, y: 90 }, { x: 1080, y: 45 },
  { x: 40, y: 220 }, { x: 200, y: 260 }, { x: 400, y: 210 },
  { x: 600, y: 250 }, { x: 820, y: 215 }, { x: 1020, y: 255 }, { x: 1140, y: 210 },
];

const links = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [0, 8], [1, 9], [2, 10], [3, 11], [4, 12], [5, 13], [6, 13], [7, 14],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
];

export function HeroGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_20%,black,transparent)]"
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 1180 320"
        className="h-[380px] w-full opacity-[0.35] md:opacity-[0.45]"
        preserveAspectRatio="xMidYMin slice"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        {links.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="#d9d9d9"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={2.5}
            fill="#a3a3a3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.03 }}
          />
        ))}
      </motion.svg>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--color-paper)_92%)]" />
    </div>
  );
}
