"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function MotionReveal({
  children,
  className = "",
  delay = 0,
}: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
