"use client";
import { Fragment, type ReactNode, useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { sections, type SearchPage } from "@/content/sections";
import { SignOut } from "./sign-out";

const SearchDialog = dynamic(() =>
  import("./dialogs").then((m) => m.SearchDialog),
);

function Theme() {
  const ref = useRef<HTMLSelectElement>(null);
  function set(theme: string) {
    document.documentElement.classList.toggle(
      "dark",
      theme === "Dark" ||
        (theme === "System" &&
          matchMedia("(prefers-color-scheme:dark)").matches),
    );
  }
  useEffect(() => {
    const el = ref.current!;
    let theme;
    try {
      theme = localStorage.getItem("theme")?.toLowerCase();
    } catch {
      // Storage may be disabled. Keep the system default.
    }
    el.value =
      theme === "dark" ? "Dark" : theme === "light" ? "Light" : "System";
    const media = matchMedia("(prefers-color-scheme:dark)");
    const update = () => set(el.value);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <select
      ref={ref}
      className="btn-sm"
      aria-label="Theme"
      defaultValue="System"
      onChange={(e) => {
        set(e.target.value);
        try {
          localStorage.setItem("theme", e.target.value);
        } catch {
          // The selection still applies for this page.
        }
      }}
    >
      {["Light", "Dark", "System"].map((v) => (
        <option key={v}>{v}</option>
      ))}
    </select>
  );
}
// Next preserves inactive routes under Activity. Drop that DOM at the
// home boundary so even hidden tracker links and progress stay off Bio.
export function SiteContent({ children }: { children: ReactNode }) {
  const home = usePathname() === "/";
  return <Fragment key={home ? "home" : "inner"}>{children}</Fragment>;
}

export function SiteHeader({
  signedIn,
  pages,
}: {
  signedIn: boolean;
  pages: SearchPage[];
}) {
  const path = usePathname();
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) setSearching(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" href="/">
          Otohime<span> · 35.6° N</span>
        </Link>
        <nav aria-label="Main">
          {sections.map(({ href, title }) => (
            <Link
              key={href}
              href={href}
              className="nav-item"
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {title}
            </Link>
          ))}
        </nav>
        <div className="utilities">
          <button
            className="kbd-search"
            aria-label="Global search"
            onClick={() => setSearching(true)}
          >
            <span className="desktop">Search</span>
            <span className="kbd">⌘K</span>
          </button>
          <Theme />
          {signedIn ? (
            <>
              <Link className="btn-sm" href="/account">
                Account
              </Link>
              <SignOut />
            </>
          ) : (
            <Link
              className="btn-sm"
              href={
                path === "/sign-in" || path === "/"
                  ? "/sign-in"
                  : "/sign-in?next=" + encodeURIComponent(path)
              }
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
      {searching && (
        <SearchDialog
          includeGames={path !== "/"}
          pages={pages}
          close={() => setSearching(false)}
        />
      )}
    </header>
  );
}
