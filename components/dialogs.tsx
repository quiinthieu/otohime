import type { SearchPage } from "@/content/sections";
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
export function SearchDialog({
  includeGames,
  close,
  pages,
}: {
  close: () => void;
  pages: SearchPage[];
  includeGames: boolean;
}) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const links = pages.filter((p) =>
    [p.title, p.note, p.group].join(" ").toLowerCase().includes(query),
  );
  const results =
    !includeGames || !query
      ? []
      : catalog.filter(
          ({ item, game, tab }) =>
            matches(item, q) ||
            [game.name, game.short, tab.name]
              .join(" ")
              .toLowerCase()
              .includes(query),
        );
  return (
    <Dialog title="Search" close={close}>
      <input
        autoFocus
        type="search"
        aria-label="Search the site"
        placeholder={
          includeGames
            ? "Find a page, project, note, item, card, recipe or quest…"
            : "Find a section, project or note…"
        }
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <p className="g-meta">{results.length + links.length} results</p>
      {links.map((p) => (
        <Link
          key={p.href}
          className="dense-row"
          href={p.href}
          onClick={close}
          prefetch={false}
        >
          <span className="grow">{p.title}</span>
          <small>{p.group}</small>
        </Link>
      ))}
      {results.map(({ item, tab, game }) => (
        <Link
          className="dense-row"
          prefetch={false}
          href={href(game, tab.key, item)}
          onClick={close}
          key={game.slug + tab.key + item.id}
        >
          <span className="grow">{item.name}</span>
          <small>
            {game.short} · {tab.name}
          </small>
        </Link>
      ))}
    </Dialog>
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
              ? "Keep higher counts and add checked items. Incoming ratings and text replace existing values."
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
