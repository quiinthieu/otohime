"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { games, gameFor } from "@/lib/games/registry";
import { apply, completeChild, exportCode } from "@/lib/games/import-parsers";
import type { Archive, Progress } from "@/lib/games/model";
import { RatingEditor } from "./games/rating-editor";
import { Hub } from "./hub";
import { TrackerView } from "./tracker";
import { Dialog, Import } from "./dialogs";
import { PreviewControl } from "./games/preview-control";

export function OwnerEditor({
  initial,
  slug,
  tab,
  find,
}: {
  initial: Archive;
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
    async function refresh() {
      if (queue.current || document.hidden) return;
      const id = ++sequence.current;
      try {
        const res = await fetch("/api/games/progress", { cache: "no-store" });
        if (!res.ok) throw Error();
        if (id !== sequence.current) return;
        // Another tab may have entered preview or signed out.
        if (res.headers.get("x-archive-access") !== "owner") {
          window.location.reload();
          return;
        }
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
    window.addEventListener("focus", refresh);
    const timer = setInterval(refresh, 30000);
    return () => {
      window.removeEventListener("focus", refresh);
      clearInterval(timer);
    };
  }, []);

  // Apply taps immediately, but send them in order. Only the tail of the
  // queue can replace the optimistic view with the server's archive.
  function send(path: string, data: Progress, patchSlug?: string) {
    if (!patchSlug && queue.current) return Promise.resolve(false);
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
          headers: {
            "Content-Type": "application/json",
            ...(path === "progress" && patchSlug
              ? { "X-Game-Slug": patchSlug }
              : {}),
          },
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
  function download() {
    const url = URL.createObjectURL(
      new Blob([exportCode(slug ? { [slug]: archive[slug] } : archive)], {
        type: "application/json",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "otohime-" + (slug || "archive") + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const saveProgress = (delta: Progress) =>
    send(
      slug === "totk" && (!tab || tab === "progression")
        ? "progress"
        : slug + "/progress",
      delta,
      slug,
    );
  const openImport = () => show("Import Code"),
    close = () => show("");
  const navigation = (
    <nav aria-label="Games">
      {[{ slug: "", short: "All Worlds" }, ...games].map((g) => (
        <Link
          onClick={close}
          className={"nav-item " + ((slug ?? "") === g.slug ? "on" : "")}
          key={g.slug}
          href={g.slug ? "/games/" + g.slug : "/games"}
        >
          {g.short}
        </Link>
      ))}
    </nav>
  );
  return (
    <>
      <main className="archive" data-world={game?.slug}>
        <div className="game-bar">
          {game ? (
            navigation
          ) : (
            <span className="index pigment">
              Room 04 · Personal collector archive
            </span>
          )}
          <div className="actions">
            <PreviewControl disabled={busy} />
            <span className="status-chip" role="status">
              {busy ? "Saving…" : error ? "Sync error" : "Owner · Synced"}
            </span>
          </div>
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="page-head">
          <div>
            {game?.playing && (
              <span className="playing">Currently Playing</span>
            )}
            <h1 className="page-title">{game?.name ?? "Games Archive"}</h1>
            <p className="page-sub">
              {game?.meta ??
                "Track each playthrough, save milestones and manage your backups."}
            </p>
          </div>
          <div className="actions">
            {game?.slug === "oot" && (
              <button
                className="btn-sm complete-oot"
                disabled={busy}
                onClick={() => show("Mark 100% complete")}
              >
                Mark 100% complete
              </button>
            )}
            <button className="btn-sm" onClick={download}>
              {game ? "Export JSON" : "Export All JSON"}
            </button>
            <button className="btn-sm" onClick={openImport}>
              Import archive
            </button>
          </div>
        </div>
        {game && (
          <RatingEditor
            key={game.slug}
            p={archive[game.slug]}
            save={saveProgress}
          />
        )}
        {game ? (
          <TrackerView
            key={[game.slug, tab, find].join("/")}
            game={game}
            tab={tab}
            find={find}
            p={archive[game.slug]}
            owner
            disabled={false}
            save={saveProgress}
          />
        ) : (
          <Hub archive={archive} />
        )}
        {game && (
          <button className="btn-sm" onClick={() => show("Reset progress")}>
            Reset game
          </button>
        )}
      </main>
      {modal && (
        <Dialog key={modal} title={modal} close={close}>
          {modal === "Import Code" ? (
            <Import
              archive={archive}
              owner
              saving={busy}
              commit={(raw, mode) => send("import", { raw, mode })}
            />
          ) : modal === "Mark 100% complete" && game?.slug === "oot" ? (
            <div className="stack">
              <p>
                Complete all 65 Pre-Temple milestones and set Gold Skulltulas to
                100? Your rating, verdict, Fairy Thoughts and song will stay as
                they are.
              </p>
              <div className="actions">
                <button className="btn-sm" onClick={close}>
                  Cancel
                </button>
                <button
                  className="btn-sm btn-accent"
                  disabled={busy}
                  onClick={async () => {
                    if (await saveProgress(completeChild)) close();
                  }}
                >
                  Confirm completion
                </button>
              </div>
            </div>
          ) : (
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
          )}
          {error && <p role="alert">{error}</p>}
        </Dialog>
      )}
    </>
  );
}
