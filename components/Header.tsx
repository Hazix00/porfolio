import Link from "next/link";
import type { Lang } from "@/content/dictionaries";
import ThemeToggle from "./ThemeToggle";
import LangSwitch from "./LangSwitch";
import MobileMenu from "./MobileMenu";

type Dict = Record<string, string>;

export default function Header({
  lang,
  dict,
}: {
  lang: Lang;
  dict: Dict;
}) {
  return (
    <header className="site-header">
      <Link className="brand" href={`/${lang}`} aria-label={dict["nav.home"]}>
        <span className="brand-mark">
          H<span>.</span>
        </span>
        <span>HAMZA TAOUSSI</span>
      </Link>
      <nav className="desktop-nav" aria-label={dict["nav.mainLabel"]}>
        <Link href={`/${lang}#about`}>{dict["nav.about"]}</Link>
        <Link href={`/${lang}#work`}>{dict["nav.work"]}</Link>
        <Link href={`/${lang}#expertise`}>{dict["nav.expertise"]}</Link>
        <Link href={`/${lang}#experience`}>{dict["nav.experience"]}</Link>
      </nav>
      <div className="header-actions">
        <LangSwitch lang={lang} dict={dict} />
        <ThemeToggle dict={dict} />
        <Link className="header-contact" href={`/${lang}/contact`}>
          {dict["nav.contact"]} <span>↗</span>
        </Link>
        <MobileMenu lang={lang} dict={dict} />
      </div>
    </header>
  );
}