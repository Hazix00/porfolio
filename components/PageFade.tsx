"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Route-level entrance fade for pages without their own hero animation. */
export default function PageFade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}