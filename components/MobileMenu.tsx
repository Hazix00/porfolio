"use client";

import Link from "next/link";
import { useState } from "react";
import type { Lang } from "@/content/dictionaries";

type Dict = Record<string, string>;

export default function MobileMenu({
  lang,
  dict,
}: {
  lang: Lang;
  dict: Dict;
}) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${lang}#about`, label: dict["nav.about"] },
    { href: `/${lang}#work`, label: dict["nav.work"] },
    { href: `/${lang}#expertise`, label: dict["nav.expertise"] },
    { href: `/${lang}#experience`, label: dict["nav.experience"] },
    { href: `/${lang}/contact`, label: dict["nav.contact"] },
  ];

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? dict["nav.closeMenu"] : dict["nav.openMenu"]}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <i></i>
        <i></i>
      </button>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}