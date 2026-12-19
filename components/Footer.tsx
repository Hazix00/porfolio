import Link from "next/link";
import type { Lang } from "@/content/dictionaries";

type Dict = Record<string, string>;

export default function Footer({
  lang,
  dict,
}: {
  lang: Lang;
  dict: Dict;
}) {
  return (
    <footer className="site-footer section-wrap">
      <Link className="brand" href={`/${lang}`}>
        <span className="brand-mark">
          H<span>.</span>
        </span>
        <span>HAMZA TAOUSSI</span>
      </Link>
      <span>{dict["footer.note"]}</span>
      <span>© {new Date().getFullYear()} HAMZA TAOUSSI</span>
    </footer>
  );
}