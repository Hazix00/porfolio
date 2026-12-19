/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "",
  trailingSlash: true,
  images: { unoptimized: true },
  // NOTE: the `i18n` key is Pages-Router-only; with App Router + output:export
  // it errors ("Specified i18n cannot be used with output: export").
  // Locale routing here = app/[lang] segment + generateStaticParams.
};

export default nextConfig;
