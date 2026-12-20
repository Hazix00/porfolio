import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { dictionaries, type Lang } from "@/content/dictionaries";

const langs = ["en", "fr"] as const;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

const titles: Record<Lang, string> = {
  en: "Hamza Taoussi — Senior Full-Stack Developer",
  fr: "Hamza Taoussi — Développeur Full-Stack Senior",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = dictionaries[lang as Lang];
  const title = titles[lang as Lang] ?? titles.en;
  return {
    title,
    description: dict["hero.intro"],
    alternates: { canonical: `/${lang}` },
    openGraph: {
      type: "website",
      siteName: "Hamza Taoussi",
      title,
      description: dict["hero.intro"],
      url: `https://hamza.taoussi.qd.je/${lang}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!langs.includes(lang as Lang)) notFound();
  const dict = dictionaries[lang as Lang];

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${lang}";`,
        }}
      />
      <Header lang={lang as Lang} dict={dict} />
      <MotionProvider>{children}</MotionProvider>
      <Footer lang={lang as Lang} dict={dict} />
    </>
  );
}