"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const links = [
    { href: `/${lang}#about`, label: dict["nav.about"] },
    { href: `/${lang}#work`, label: dict["nav.work"] },
    { href: `/${lang}#expertise`, label: dict["nav.expertise"] },
    { href: `/${lang}#experience`, label: dict["nav.experience"] },
    { href: `/${lang}#contact`, label: dict["nav.contact"] },
  ];

  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? dict["nav.closeMenu"] : dict["nav.openMenu"]}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <i></i>
        <i></i>
      </button>
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${open ? " open" : ""}`}
      >
        {links.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            ref={i === 0 ? firstLinkRef : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}