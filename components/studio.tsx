"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { games, gameFor } from "@/lib/games/registry";
import { apply, exportCode } from "@/lib/games/import-parsers";
import type { Archive, Progress } from "@/lib/games/model";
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
  const queue = useRef<Promise<boolean> | null>(null);
  const confirmed = useRef(initial);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("Search games");
      }
    }
    async function refresh() {
      if (queue.current || document.hidden) return;
      const id = ++sequence.current;
      try {
        const res = await fetch("/api/games/progress", { cache: "no-store" });
        if (!res.ok) throw Error();
        const data = await res.json();
        if (id === sequence.current) {
          confirmed.current = data;
          setArchive(data);
          fail("");
        }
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
  }, []);

  // Apply taps immediately, but send them in order. Only the tail of the
  // queue can replace the optimistic view with the server's archive.
  function send(path: string, data: Progress, patchSlug?: string) {
    if (!owner || (!patchSlug && queue.current)) return Promise.resolve(false);
    const id = ++sequence.current;
    if (patchSlug) {
      setArchive((prev) => ({
        ...prev,
        [patchSlug]: apply(patchSlug, prev[patchSlug], data, "patch"),
      }));
    }
    if (!queue.current) fail("");
    working(true);
    const previous = queue.current;
    async function save() {
      await previous;
      try {
        const response = await fetch("/api/games/" + path, {
          method: patchSlug ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw Error();
        confirmed.current = await response.json();
        if (!patchSlug) show((current) => (current === modal ? "" : current));
        return true;
      } catch {
        fail("Save could not be confirmed. Reload and check your session.");
        return false;
      } finally {
        if (id === sequence.current) {
          setArchive(confirmed.current);
          queue.current = null;
          working(false);
        }
      }
    }
    queue.current = save();
    return queue.current;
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
            disabled={!owner}
            save={(delta) => send(game.slug + "/progress", delta, game.slug)}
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
              owner={owner}
              saving={busy}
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
