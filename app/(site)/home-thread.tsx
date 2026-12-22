"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeThread } from "@/lib/home-reveal";

export function HomeThread({ children }: { children: ReactNode }) {
  const home = useRef<HTMLElement>(null);
  useEffect(() => {
    const targets = home.current!.querySelectorAll<HTMLElement>("[data-reveal]");
    return observeThread([...targets]);
  }, []);
  return (
    <main className="home" ref={home}>
      {children}
    </main>
  );
}
