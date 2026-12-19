"use client";

import { motion } from "motion/react";

type Dict = Record<string, string>;

const EASE = [0.2, 0.8, 0.2, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/**
 * Hero section with mount entrance: copy staggers in, orbit rings
 * rotate slowly forever, satellite nodes float. Reduced-motion users
 * get plain fades (MotionConfig reducedMotion="user" in MotionProvider).
 */
export default function Hero({
  lang,
  dict,
}: {
  lang: string;
  dict: Dict;
}) {
  return (
    <section className="hero section-wrap">
      <motion.div
        className="hero-topline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="eyebrow">
          <span className="status-dot"></span>
          <span>{dict["hero.availability"]}</span>
        </span>
        <span className="hero-index">PORTFOLIO / 2026</span>
      </motion.div>
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p className="kicker" variants={item}>
            {dict["hero.kicker"]}
          </motion.p>
          <motion.h1
            variants={item}
            dangerouslySetInnerHTML={{ __html: dict["hero.title"] }}
          />
          <motion.p className="hero-intro" variants={item}>
            {dict["hero.intro"]}
          </motion.p>
          <motion.div className="hero-ctas" variants={item}>
            <motion.a
              className="button button-dark"
              href={`/${lang}#work`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{dict["hero.ctaWork"]}</span>
              <span>↘</span>
            </motion.a>
            <motion.a
              className="text-link"
              href="mailto:taoussi.hamza.dev@gmail.com"
              whileHover={{ y: -2 }}
            >
              {dict["hero.ctaContact"]}
            </motion.a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-art"
          aria-label={dict["hero.artLabel"]}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          <motion.div
            className="orbit orbit-one"
            animate={{ rotate: [-24, 336] }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="orbit orbit-two"
            animate={{ rotate: [49, 409] }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="art-label label-top"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {dict["hero.artMotto"]}
          </motion.div>
          <motion.div
            className="core-node"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 120 }}
          >
            <span className="core-symbol">
              H<span>.</span>
            </span>
            <small dangerouslySetInnerHTML={{ __html: dict["hero.artCore"] }} />
          </motion.div>
          {(
            [
              ["node-a", -7, "hero.artDesign", "API", 0.55],
              ["node-b", 8, "hero.artFlow", "DATA", 0.65],
              ["node-c", 8, "hero.artDelivery", "UX", 0.75],
              ["node-d", -7, "hero.artReliability", "OPS", 0.85],
            ] as const
          ).map(([cls, rotate, labelKey, title, delay]) => (
            <motion.div
              key={cls}
              className={`orbit-node ${cls}`}
              style={{ rotate }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { delay, duration: 0.4 },
                scale: { delay, type: "spring", stiffness: 140 },
                y: {
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: delay + 0.6,
                },
              }}
            >
              <b>{title}</b>
              <small>{dict[labelKey]}</small>
            </motion.div>
          ))}
          <motion.div
            className="art-cross cross-a"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            +
          </motion.div>
          <motion.div
            className="art-cross cross-b"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            +
          </motion.div>
          <motion.div
            className="art-label label-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {dict["hero.artFooter"]}
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        className="hero-foot"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
      >
        <span>{dict["hero.location"]}</span>
        <span>{dict["hero.scrollToExplore"]}</span>
      </motion.div>
    </section>
  );
}