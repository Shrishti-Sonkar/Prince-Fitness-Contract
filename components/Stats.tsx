"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface Stat {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { target: 500, decimals: 0, suffix: "+", label: "Members Trained" },
  { target: 4.8, decimals: 1, suffix: "★", label: "Google Rating" },
  { target: 6, decimals: 0, suffix: " AM", label: "Daily Opening" },
];

function CountUpStat({ target, decimals, suffix, label }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span className="font-heading text-5xl text-accent sm:text-6xl md:text-7xl">
        {value.toFixed(decimals)}
        {suffix}
      </span>
      <span className="mt-3 font-sans text-xs uppercase tracking-widest text-white">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-background px-6 py-24 md:px-12">
      <motion.div
        className="mx-auto grid max-w-5xl grid-cols-1 gap-12 sm:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        {STATS.map((stat) => (
          <CountUpStat key={stat.label} {...stat} />
        ))}
      </motion.div>
    </section>
  );
}
