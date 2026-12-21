import "../archive.css";
import { Suspense, type ReactNode } from "react";
export const metadata = {
  title: "otohime · Game Progress Archive",
  description: "A playthrough archive for Zelda and The Witcher 3.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <Suspense fallback={<main className="wrap">Opening archive…</main>}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
