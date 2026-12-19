"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/content/dictionaries";

type Dict = Record<string, string>;

export default function LangSwitch({ lang, dict }: { lang: Lang; dict: Dict }) {
  const pathname = usePathname();
  const other: Lang = lang === "en" ? "fr" : "en";
  // pathname may or may not include the basePath; strip it if present
  const path = pathname;
  const rest = path.startsWith(`/${lang}`) ? path.slice(3) : path;
  const target = `/${other}${rest}`;

  console.log(lang, path, target);

  return (
    <Link
      className="language-toggle"
      href={target}
      aria-label={dict["nav.switchLanguage"]}
    >
      {lang.toUpperCase()} <span>↗</span>
    </Link>
  );
}
