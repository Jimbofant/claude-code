"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

type PaperCardProps = {
  children: ReactNode;
  rotate?: number;
  from?: "left" | "right" | "bottom" | "top";
  delay?: number;
  torn?: "top" | "bottom" | "both" | "none";
  tone?: "paper" | "chalk" | "kraft";
  pin?: boolean;
  className?: string;
};

const fromOffsets: Record<NonNullable<PaperCardProps["from"]>, { x?: number; y?: number }> = {
  left: { x: -120 },
  right: { x: 120 },
  bottom: { y: 140 },
  top: { y: -140 },
};

export default function PaperCard({
  children,
  rotate = -2,
  from = "bottom",
  delay = 0,
  torn = "both",
  tone = "paper",
  pin = false,
  className,
}: PaperCardProps) {
  const offset = fromOffsets[from];
  const tornClass =
    torn === "both" ? "torn-both" : torn === "top" ? "torn-top" : torn === "bottom" ? "torn-bottom" : "";
  const toneClass =
    tone === "chalk" ? "bg-chalk" : tone === "kraft" ? "bg-kraft-dark" : "bg-paper";

  return (
    <motion.div
      initial={{ opacity: 0, rotate: rotate * 3, ...offset }}
      whileInView={{ opacity: 1, rotate, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 90, damping: 14, delay }}
      className={clsx("relative shadow-[0_18px_40px_-15px_rgba(0,0,0,0.45)]", toneClass, tornClass, "paper-texture", className)}
      style={{ rotate }}
    >
      {pin && (
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-racing shadow-[0_3px_6px_rgba(0,0,0,0.4)] border border-racing-dark z-10"
        />
      )}
      {children}
    </motion.div>
  );
}
