"use client";

import { useEffect, useState } from "react";

type Dict = Record<string, string>;

export default function ThemeToggle({ dict }: { dict: Dict }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      const isDark = document.documentElement.dataset.theme
        ? document.documentElement.dataset.theme === "dark"
        : systemDark.matches;
      setDark(isDark);
    };
    update();
    systemDark.addEventListener("change", update);
    return () => systemDark.removeEventListener("change", update);
  }, []);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      /* private mode */
    }
    const meta = document.querySelector(
      'meta[name="theme-color"]',
    ) as HTMLMetaElement | null;
    if (meta) meta.content = next === "dark" ? "#111319" : "#f7f8fc";
    setDark(next === "dark");
  };

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={dark ? dict["theme.toLight"] : dict["theme.toDark"]}
      aria-pressed={dark}
      title={dict["theme.switch"]}
    >
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
    </button>
  );
}