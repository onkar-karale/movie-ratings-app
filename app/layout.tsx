import type { Metadata } from "next";
import Link from "next/link";
// @ts-expect-error - Next.js CSS import has no TypeScript declaration in this setup.
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Movie Ratings", template: "%s | Movie Ratings" },
  description: "Rate movies from 1 to 10 - built with Next.js and Tailwind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen font-sans antialiased"
      >
        <header className="border-b border-neutral-800 bg-black px-6 py-3.5">
          <Link href="/" className="text-xl font-extrabold text-gold">
            🎬 MovieRate
          </Link>
        </header>
        <main className="mx-auto max-w-4xl px-5 pb-16 pt-8">{children}</main>
      </body>
    </html>
  );
}
