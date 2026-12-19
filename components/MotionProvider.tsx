"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Wraps the app so every motion component respects the OS/browser
 * "prefers-reduced-motion" setting: transforms collapse to fades,
 * infinite loops stop.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}