"use client";

import { useState } from "react";

export default function ProjectVisualCarousel({
  visuals,
  alt,
  label,
  previous,
  next,
  showLabels,
}: {
  visuals: string[];
  alt: string;
  label: string;
  previous: string;
  next: string;
  showLabels: string[];
}) {
  const [active, setActive] = useState(0);
  const show = (i: number) =>
    setActive(((i % visuals.length) + visuals.length) % visuals.length);

  return (
    <div className="project-carousel" aria-label={label}>
      <div className="carousel-track">
        {visuals.map((src, i) => (
          <div
            key={src}
            className={`carousel-slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button
          className="carousel-arrow"
          type="button"
          aria-label={previous}
          onClick={() => show(active - 1)}
        >
          ‹
        </button>
        <div className="carousel-dots">
          {visuals.map((_, i) => (
            <button
              key={i}
              className={`carousel-dot${i === active ? " is-active" : ""}`}
              type="button"
              aria-pressed={i === active}
              aria-label={showLabels[i]}
              onClick={() => show(i)}
            />
          ))}
        </div>
        <button
          className="carousel-arrow"
          type="button"
          aria-label={next}
          onClick={() => show(active + 1)}
        >
          ›
        </button>
        <span className="carousel-count">
          <span data-current>{String(active + 1).padStart(2, "0")}</span> /{" "}
          {String(visuals.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}