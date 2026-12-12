import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Header } from "@/components/Controls";
import { profile } from "@/content/portfolio";
import { origin } from "@/content/site";
import "./globals.css";
const font = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Bansheen Kaur | Applied AI & Cloud Security",
    template: "%s | Bansheen Kaur",
  },
  description: profile.intro,
  openGraph: {
    type: "profile",
    title: "Bansheen Kaur | Applied AI & Cloud Security",
    description: profile.intro,
    images: ["/social.png"],
  },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={font.className}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='light'?'light':'dark'}catch{}",
          }}
        />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="wrap">
          {children}
        </main>
        <footer className="wrap flex flex-wrap items-center justify-between gap-5">
          <span>© {new Date().getFullYear()} Bansheen Kaur</span>
          <div className="flex gap-6">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
          <Link className="textLink" href="#top">
            Back to top <ArrowUp />
          </Link>
        </footer>
      </body>
    </html>
  );
}
