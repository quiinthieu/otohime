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
  }[];
};

const defaultFilters = ["All", "Maxed ★★★★", "Base", "DLC", "Amiibo"];
export function Gallery({
  cases,
  filters = defaultFilters,
}: {
  cases: GalleryCase[];
  filters?: string[];
}) {
  const [filter, setFilter] = useState("All");
  // Some gear cases contain several upgrade groups or an extra weapon.
  const visible =
    filter === "Maxed ★★★★"
      ? cases
          .map((g) => ({ ...g, pieces: g.pieces.filter((i) => i.maxed) }))
          .filter((g) => g.pieces.length)
      : cases.filter(
          (g) =>
            filter === "All" || g.category.startsWith(filter.toLowerCase()),
        );
  return (
    <>
      <div
        className="relic-tags gallery-filters"
        role="group"
        aria-label="Armory filter"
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
        <p className="case">The first four-star set will appear here.</p>
      )}
      <div className="case-grid armory">
        {visible.map((g) => (
          <section key={g.name} className="case">
            <header>
              <h3>{g.name}</h3>
              {g.bonus && (
                <span className="index">★★ Set Bonus · {g.bonus}</span>
              )}
            </header>
            {g.pieces.map((i) => (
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
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
