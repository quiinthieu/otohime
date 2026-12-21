import "./archive.css";
import { Suspense, type ReactNode } from "react";
export const metadata = {
  title: "otohime · Game Progress Archive",
  description: "A playthrough archive for Zelda and The Witcher 3.",
  other: { "build-sha": process.env.BUILD_SHA },
};
const initTheme = `try{const choice=localStorage.getItem('theme')||'System';document.documentElement.classList.toggle('dark',choice==='Dark'||(choice==='System'&&matchMedia('(prefers-color-scheme:dark)').matches))}catch{}`;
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
