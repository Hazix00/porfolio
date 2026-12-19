import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { dictionaries, type Lang } from "@/content/dictionaries";

const langs = ["en", "fr"] as const;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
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