"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Scroll-reveal wrapper: content fades and rises into view once,
 * when it enters the viewport.
 *
 * TODO(user): this is the feel of the whole site — tune it.
 * Ideas: larger y (36-48?), slower duration (0.8-1?), a different
 * ease curve, or stagger blocks with the `delay` prop.
 * Current ease mirrors the site's CSS easing (cubic-bezier(.2,.8,.2,1)).
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}