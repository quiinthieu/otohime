import type { ReactNode } from "react";

export default function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <main className="auth">
      <section className="panel">{children}</section>
    </main>
  );
}
