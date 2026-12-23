import type { ReactNode } from "react";
import { site } from "@/content/site";

export function Colophon({ home = false }: { home?: boolean }) {
  return (
    <footer className="colophon">
      {home ? (
        <>
          <span className="star" aria-hidden="true">
            ✦
          </span>
          <p data-reveal="">
            Quiet correspondence, music logs, and occasional dispatches.
          </p>
        </>
      ) : (
        <span className="index">✦ Otohime · One Thread Atelier</span>
      )}
      <div data-reveal={home ? "" : undefined}>
        {site.lines.map(({ label, handle, href }) => (
          <a key={href} href={href}>
            {label}
            {home && " " + handle} ↗
          </a>
        ))}
        <a href="/sign-in">Owner sign-in</a>
      </div>
    </footer>
  );
}

export function ReadingPage({ children }: { children: ReactNode }) {
  return (
    <div className="reading-page">
      <span aria-hidden="true" className="star">
        ✦
      </span>
      {children}
      <Colophon />
    </div>
  );
}
