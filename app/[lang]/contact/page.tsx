import type { Metadata } from "next";
import { dictionaries, type Lang } from "@/content/dictionaries";
import CopyEmail from "@/components/CopyEmail";
import PageFade from "@/components/PageFade";

type Dict = Record<string, string>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = dictionaries[lang as Lang];
  return {
    title: dict["nav.contact"],
    description: dict["hero.intro"],
    alternates: { canonical: `/${lang}/contact` },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = dictionaries[lang as Lang];

  return (
    <main>
      <PageFade>
      <section className="contact-section section-wrap" id="contact">
        <div className="contact-orb" aria-hidden="true"></div>
        <div className="section-tag">
          <span>06</span>
          <span>{dict["sections.contact"]}</span>
        </div>
        <p className="contact-kicker">{dict["contact.kicker"]}</p>
        <h2 dangerouslySetInnerHTML={{ __html: dict["contact.heading"] }} />
        <div className="contact-email-row">
          <a
            className="contact-email"
            href="mailto:taoussi.hamza.dev@gmail.com"
          >
            taoussi.hamza.dev@gmail.com <span>↗</span>
          </a>
          <CopyEmail dict={dict} />
        </div>
        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/hamza-taoussi-385132160"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>
          <a href="https://github.com/Hazix00" target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href="mailto:taoussi.hamza.dev@gmail.com">
            {dict["contact.emailLink"]}
          </a>
        </div>
      </section>
      </PageFade>
    </main>
  );
}