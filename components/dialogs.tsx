import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  parseImport,
  LIMIT,
  type ImportPlan,
  apply,
} from "@/lib/games/import-parsers";
import type { Archive } from "@/lib/games/model";
import { catalog, href, matches } from "./hub";
export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-label={title}>
      <div className="panel-head">
        {title}
        <button className="btn-sm" onClick={close}>
          Close
        </button>
      </div>
      <div className="dialog-content">{children}</div>
    </dialog>
  );
}
export function Search({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const results = catalog.filter(
    ({ item, game }) =>
      matches(item, q) || game.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <input
        autoFocus
        type="search"
        aria-label="Search all games"
        placeholder="Find any item, card, recipe or quest…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <p className="g-meta">{results.length} results</p>
      {results.map(({ item, tab, game }) => (
        <Link
          className="dense-row"
          href={href(game, tab.key, item)}
          onClick={close}
          key={game.slug + item.id}
        >
          <span className="grow">{item.name}</span>
          <small>
            {game.short} · {tab.name}
          </small>
        </Link>
      ))}
    </>
  );
}
export function Import({
  owner,
  saving,
  archive,
  commit,
}: {
  owner: boolean;
  saving: boolean;
  archive: Archive;
  commit: (raw: string, mode: string) => void;
}) {
  const [raw, setRaw] = useState(""),
    [mode, setMode] = useState<"merge" | "replace">("merge");
  let plan: ImportPlan | undefined;
  if (raw)
    try {
      plan = parseImport(raw);
    } catch {}
  return (
    <div className="stack">
      <label>
        Gemini Canvas backup code, BOTW link or Otohime JSON
        <textarea
          value={raw}
          maxLength={LIMIT + 1}
          onChange={(e) => setRaw(e.target.value)}
          rows={5}
        />
      </label>
      <input
        aria-label="Upload JSON"
        type="file"
        accept=".json"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f)
            setRaw(f.size > LIMIT ? "File exceeds 128 KB" : await f.text());
        }}
      />
      {raw && !plan && (
        <p role="alert">
          Invalid save. Check IDs, values and format (max 128 KB).
        </p>
      )}
      {plan && (
        <>
          <h3>{plan.title}</h3>
          <select
            aria-label="Import mode"
            value={mode}
            onChange={(e) =>
              setMode(e.target.value === "merge" ? "merge" : "replace")
            }
          >
            <option value="merge">Merge</option>
            <option value="replace">Replace</option>
          </select>
          <p>
            {mode === "merge"
              ? "Keep higher counts and add checked items. Incoming text replaces existing text."
              : "Clear existing progress in the listed scope before importing."}
          </p>
          {Object.entries(plan.games).map(([slug, p]) => {
            const prev = archive[slug],
              next = apply(slug, prev, p, mode, plan.scope);
            return (
              <p key={slug}>
                {slug} · {Object.keys(p).length} fields ·{" "}
                {Object.keys(next).filter((k) => next[k] !== prev[k]).length}{" "}
                added or changed ·{" "}
                {Object.keys(prev).filter((k) => !(k in next)).length} cleared
              </p>
            );
          })}
          {owner && (
            <button
              className="btn-sm btn-accent"
              disabled={saving}
              onClick={() => commit(raw, mode)}
            >
              {saving ? "Saving..." : "Confirm import"}
            </button>
          )}
        </>
      )}
      {!owner && <p>Public Read-Only · Only the owner can save imports.</p>}
    </div>
  );
}
