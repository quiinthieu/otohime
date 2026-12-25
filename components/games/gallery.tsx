"use client";

import { useState } from "react";
type GalleryCase = {
  name: string;
  category: string;
  bonus?: string;
  pieces: {
    id: string;
    name: string;
    acquired: boolean;
    maxed: boolean;
    rank: number | null;
    fixed?: boolean;
  }[];
};

const defaultFilters = ["All", "Maxed ★★★★", "Base", "DLC", "Amiibo"];
// Piece filters keep partial cases; other filters match a whole case.
const pieceFilters: Record<string, (i: GalleryCase["pieces"][0]) => boolean> = {
  "Maxed ★★★★": (i) => i.maxed,
  Collected: (i) => i.acquired,
};
export function Gallery({
  cases,
  filters = defaultFilters,
  label = "Armory filter",
  className = "armory",
  collapsible = false,
}: {
  cases: GalleryCase[];
  filters?: string[];
  label?: string;
  className?: string;
  collapsible?: boolean;
}) {
  const [filter, setFilter] = useState("All");
  const keep = pieceFilters[filter];
  // Some gear cases contain several upgrade groups or an extra weapon.
  const visible = cases.filter((g) =>
    keep
      ? g.pieces.some(keep)
      : filter === "All" || g.category.startsWith(filter.toLowerCase()),
  );
  return (
    <>
      <div
        className="relic-tags gallery-filters"
        role="group"
        aria-label={label}
      >
        {filters.map((f) => (
          <button
            className="btn-sm"
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {!visible.length && (
        <p className="case">
          {filter === "Collected"
            ? "The first find will appear here."
            : "The first four-star set will appear here."}
        </p>
      )}
      <div className={"case-grid " + className}>
        {visible.map((g) => {
          const pieces = (keep ? g.pieces.filter(keep) : g.pieces).map((i) => (
            <div key={i.id} className="piece">
              <span>
                <span
                  aria-label={i.acquired ? "Acquired" : "Uncollected"}
                  role="img"
                >
                  {i.acquired ? "✦" : "◇"}
                </span>{" "}
                {i.name.split(" (")[0]}
              </span>
              {i.rank !== null && (
                <span
                  className="rank"
                  role="img"
                  aria-label={i.rank + " of 4 stars"}
                >
                  {"★".repeat(i.rank)}
                  <span>{"☆".repeat(4 - i.rank)}</span>
                </span>
              )}
              {i.fixed && <span className="rank">Fixed</span>}
            </div>
          ));
          const head = (
            <>
              <h3>{g.name}</h3>
              {g.bonus && (
                <span className="index">★★ Set Bonus · {g.bonus}</span>
              )}
            </>
          );
          return collapsible ? (
            <details
              key={g.name}
              className="case"
              open={filter !== "All" || undefined}
            >
              <summary>
                {head}
                <span className="index">
                  {g.pieces.filter((i) => i.acquired).length} /{" "}
                  {g.pieces.length}
                </span>
              </summary>
              {pieces}
            </details>
          ) : (
            <section key={g.name} className="case">
              <header>{head}</header>
              {pieces}
            </section>
          );
        })}
      </div>
    </>
  );
}
