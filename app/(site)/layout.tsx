import "../atelier.css";
import "../archive.css";
import "../cabinet.css";
import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import { isOwnerSession } from "@/lib/owner";
import { getSession } from "@/lib/dal";
import { SiteContent, SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { sections, editions } from "@/content/sections";

import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--display",
});
const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--index",
});

const pages = [
  ...sections.map((p) => ({ ...p, group: "Section" })),
  ...[...site.projectList, ...editions].map((p) => ({
    ...p,
    group: "Project",
  })),
  ...site.notes.map((n) => ({
    title: n.title,
    href: "/notes/" + n.slug,
    note: [n.body, ...n.tags].join(" "),
    group: "Note",
  })),
];

async function Header() {
  await connection();
  return <SiteHeader owner={isOwnerSession(await getSession())} pages={pages} />;
}

export const metadata = {
  title: "Otohime · Systems, Craft & Worlds",
  description:
    "Data platforms, tactile software, engineering notes and a personal games archive.",
  other: { "build-sha": process.env.BUILD_SHA },
};
const initTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem("theme")?.toLowerCase() } catch {}
  const dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme:dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={[serif.variable, sans.variable, mono.variable].join(" ")}
      suppressHydrationWarning
    >
      <head>
        {/* Match the independent exhibit layouts before the first paint. */}
        <style>{"@view-transition{navigation:auto;types:hop}"}</style>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <Suspense fallback={<div className="topbar-inner" />}>
          <Header />
        </Suspense>
        <Suspense
          fallback={<main className="reading-page">Opening archive…</main>}
        >
          <SiteContent>{children}</SiteContent>
        </Suspense>
      </body>
    </html>
  );
}
