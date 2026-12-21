"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { games, gameFor } from "@/lib/games/registry";
import { exportCode } from "@/lib/games/import-parsers";
import type { Archive } from "@/lib/games/model";
import { Hub } from "./hub";
import { TrackerView } from "./tracker";
import { Dialog, Search, Import } from "./dialogs";
import { SignOut } from "./sign-out";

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
    el.value = localStorage.getItem("theme") || "System";
    const media = matchMedia("(prefers-color-scheme:dark)");
    const update = () => set(el.value);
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
        localStorage.setItem("theme", e.target.value);
        set(e.target.value);
      }}
    >
      {["Light", "Dark", "System"].map((v) => (
        <option key={v}>{v}</option>
      ))}
    </select>
  );
}
export function Studio({
  initial,
  owner,
  signedIn,
  slug,
  tab,
  find,
}: {
  initial: Archive;
  owner: boolean;
  signedIn: boolean;
  slug?: string;
  tab?: string;
  find?: string;
}) {
  const [archive, setArchive] = useState(initial),
    [modal, show] = useState(""),
    [busy, working] = useState(false),
    [error, fail] = useState("");
  const game = gameFor(slug ?? "");
  const sequence = useRef(0);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("Search games");
      }
    }
    async function refresh() {
      if (busy || document.hidden) return;
      const id = ++sequence.current;
      try {
        const res = await fetch("/api/games/progress", { cache: "no-store" });
        if (!res.ok) throw Error();
        const data = await res.json();
        if (id === sequence.current) setArchive(data);
      } catch {
        if (id === sequence.current)
          fail("Could not sync. Reload to try again.");
      }
    }
    window.addEventListener("keydown", shortcut);
    window.addEventListener("focus", refresh);
    const timer = setInterval(refresh, 30000);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("focus", refresh);
      clearInterval(timer);
    };
  }, [busy]);
  async function send(path: string, data: unknown, method = "POST") {
    if (busy || !owner) return;
    sequence.current++;
    working(true);
    fail("");
    try {
      const response = await fetch("/api/games/" + path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw Error();
      setArchive(await response.json());
      show("");
    } catch {
      fail("Save could not be confirmed. Reload and check your session.");
    } finally {
      working(false);
    }
  }
  function download(all = false) {
    const url = URL.createObjectURL(
      new Blob(
        [exportCode(!all && slug ? { [slug]: archive[slug] } : archive)],
        { type: "application/json" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "otohime-" + (slug || "archive") + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const openImport = () => show("Import Code"),
    close = () => show("");
  const navigation = (
    <nav>
      {[{ slug: "", short: "Games" }, ...games].map((g) => (
        <Link
          onClick={close}
          className={"nav-item " + ((slug ?? "") === g.slug ? "on" : "")}
          key={g.slug}
          href={g.slug ? "/games/" + g.slug : "/"}
        >
          {g.short}
        </Link>
      ))}
    </nav>
  );
  const account = signedIn ? (
    <>
      <Link href="/account" className="btn-sm">
        Account
      </Link>
      <SignOut />
    </>
  ) : (
    <Link
      className="btn-sm"
      href={
        slug
          ? "/sign-in?next=" + encodeURIComponent("/games/" + slug)
          : "/sign-in"
      }
    >
      Sign In
    </Link>
  );
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/">
            <span className="logo-sq">乙</span>
            <span className="brand-name">otohime</span>
          </Link>
          <div className="desktop">{navigation}</div>
          <button
            className="kbd-search"
            aria-label="Global search"
            onClick={() => show("Search games")}
          >
            <span className="desktop">Search items…</span>
            <span className="kbd">⌘K</span>
          </button>
          <span className="status-chip" role="status">
            <span className={"dot " + (owner ? "dot-ok" : "dot-ro")} />
            {owner
              ? busy
                ? "Saving…"
                : error
                  ? "Sync error"
                  : "Owner · Synced"
              : "Public Read-Only"}
          </span>
          <div className="desktop">
            {account}
            <button className="btn-sm" onClick={openImport}>
              Import Code
            </button>
          </div>
          <Theme />
          <button
            aria-label="Menu"
            className="btn-sm mobile"
            onClick={() => show("Games")}
          >
            ☰
          </button>
        </div>
      </header>
      <main className="wrap">
        {error && <p role="alert">{error}</p>}
        <div className="page-head">
          <div>
            <h1 className="page-title">
              {game?.name ?? "Game Progress Archive"}
            </h1>
            <p className="page-sub">
              {game?.meta ??
                "Active playthroughs · Checklists, collections and missable quests"}
            </p>
          </div>
          <div className="actions">
            <button className="btn-sm" onClick={() => download()}>
              {game ? "Export JSON" : "Export All JSON"}
            </button>
            <button className="btn-sm btn-accent" onClick={openImport}>
              + Import Gemini Code
            </button>
          </div>
        </div>
        {game ? (
          <TrackerView
            key={[game.slug, tab, find].join("/")}
            game={game}
            tab={tab}
            find={find}
            p={archive[game.slug]}
            owner={owner}
            disabled={!owner || busy}
            save={(delta) => send(game.slug + "/progress", delta, "PATCH")}
          />
        ) : (
          <Hub
            archive={archive}
            owner={owner}
            openImport={openImport}
            exportAll={() => download(true)}
          />
        )}
        {owner && game && (
          <button className="btn-sm" onClick={() => show("Reset progress")}>
            Reset game
          </button>
        )}
      </main>
      {modal && (
        <Dialog key={modal} title={modal} close={close}>
          {modal === "Search games" ? (
            <Search close={close} />
          ) : modal === "Import Code" ? (
            <Import
              archive={archive}
              owner={owner && !busy}
              commit={(raw, mode) => send("import", { raw, mode })}
            />
          ) : modal === "Reset progress" ? (
            <div className="stack">
              Clear all progress for {game?.name}? Export a backup first.
              <button
                className="btn-sm"
                disabled={busy}
                onClick={() => send(slug + "/reset", {})}
              >
                Confirm reset
              </button>
            </div>
          ) : (
            <div className="stack">
              {navigation}
              {account}
              <button className="btn-sm" onClick={openImport}>
                Import Code
              </button>
            </div>
          )}
          {error && <p role="alert">{error}</p>}
        </Dialog>
      )}
    </>
  );
}
