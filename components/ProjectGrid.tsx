"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Lang } from "@/content/dictionaries";
import { projects, projectOrder } from "@/content/projects";

type Dict = Record<string, string>;

export default function ProjectGrid({
  lang,
  dict,
}: {
  lang: Lang;
  dict: Dict;
}) {
  return (
    <div className="project-grid">
      {projectOrder.map((slug, i) => {
        const project = projects[slug];
        return (
          <motion.article
            className="project-card"
            key={slug}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.55,
              delay: i * 0.07,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            whileHover={{ y: -5, transition: { duration: 0.25 } }}
          >
            <Link
              className="project-visual"
              href={`/${lang}/projects/${slug}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.visual}
                alt={dict[project.altKey] ?? project.title}
                loading="lazy"
                decoding="async"
              />
            </Link>
            <div className="project-meta">
              <span>{dict[`projects.${project.dictKey}.category`]}</span>
              <span>{project.meta}</span>
            </div>
            <div className="project-title-row">
              <h3>
                <Link href={`/${lang}/projects/${slug}`}>
                  {project.title}
                </Link>
              </h3>
              <span className="project-arrow">↗</span>
            </div>
            <p>{dict[`projects.${project.dictKey}.desc`]}</p>
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}