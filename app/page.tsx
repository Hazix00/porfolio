import Link from "next/link";

export default function RootPage() {
  return (
    <main
      className="section-wrap"
      style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}
    >
      <meta httpEquiv="refresh" content="0;url=/en/" />
      <p>
        <Link href="/en">English</Link> · <Link href="/fr">Français</Link>
      </p>
    </main>
  );
}
