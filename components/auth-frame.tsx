import { ReadingPage } from "./colophon";
import type { ReactNode } from "react";

export default function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <ReadingPage>
      <main className="auth">
        <section className="panel">{children}</section>
      </main>
    </ReadingPage>
  );
}
