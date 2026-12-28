import Link from "next/link";
import { useState } from "react";
import { totk } from "@/lib/games/data/totk";
import { journey, readouts } from "@/lib/games/journey";
import { href, matches } from "../hub";
import type { Controls } from "../extras";

function section(row: keyof ReturnType<typeof readouts>) {
  if (row === "towers") return { name: "Skyview Towers" };
  if (row === "medals") return { name: "Monster Medals" };
}

function Rule({ value, total }: { value: number; total: number }) {
  return (
    <div className="track" aria-hidden="true">
      <div className="fill" style={{ width: (value / total) * 100 + "%" }} />
    </div>
  );
}

export function ProgressionJourney({
  p,
  save,
  disabled,
  find,
}: Controls & { find?: string }) {
  const [filter, choose] = useState("All Phases");
  const [query, search] = useState(find ?? "");
  const { active, chapters, completed, total } = journey(p);
  const next = active?.next;
  const metrics = readouts(p);
  const visible = chapters.filter((phase) => {
    if (filter === "Completed" && phase.next) return false;
    if (filter === "Up Next" && phase !== active) return false;
    return !query || phase.steps.some((step) => matches(step, query));
  });

  return (
    <div className="road">
      <section className="road-spot" aria-live="polite">
        <div>
          <div className="index">
            {next ? "Next Up" : "Journey complete"} · {completed} / {total}{" "}
            steps
          </div>
          <Rule value={completed} total={total} />
          {active && (
            <div className="mono">
              Phase {active.number} · {active.title}
            </div>
          )}
        </div>
        <div>
          <h2>{next?.name ?? "Every step, from sky to surface."}</h2>
          <p>
            {next?.detail ??
              "All seven phases are complete. Revisit your collections whenever you like."}
          </p>
        </div>
        {next && (
          <button
            className="btn-sm"
            disabled={disabled}
            aria-label={"Mark " + next.name + " done"}
            onClick={(event) => {
              // The next step replaces this one immediately. Keyboard clicks have detail 0.
              if (event.detail < 2) save({ [next.id]: 1 });
            }}
          >
            Mark done
          </button>
        )}
      </section>
      <div className="filters filter-strip">
        <div className="road-pills" role="group" aria-label="Phase filter">
          {["All Phases", "Up Next", "Completed"].map((name) => (
            <button
              key={name}
              className="btn-sm"
              aria-pressed={filter === name}
              onClick={() => choose(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          type="search"
          aria-label="Search tracker"
          placeholder="Search steps…"
          value={query}
          onChange={(event) => search(event.target.value)}
        />
      </div>
      {!visible.length && (
        <p className="note">
          {query
            ? "No results. Try another step or filter."
            : active
              ? "No completed phases yet."
              : "All phases complete."}
        </p>
      )}
      {visible.map((phase) => (
        <section
          key={phase.number}
          className="road-phase knot"
          data-active={phase === active}
          aria-current={phase === active ? "step" : undefined}
        >
          <header>
            <span className="road-number">{phase.number}</span>
            <div>
              <h3>{phase.title}</h3>
              <p>{phase.subtitle}</p>
            </div>
            <span className="mono">
              {phase.completed} / {phase.total} · {phase.status}
            </span>
          </header>
          {phase.rows.map((row) => {
            if (typeof row === "string")
              return query ? null : (
                <div className="road-readout" key={row}>
                  {row === "prep" && <h4>Battery &amp; Armor Prep</h4>}
                  {metrics[row].map(({ name, value, total, tab }) => (
                    <div className="road-meter" key={name}>
                      <strong>{name}</strong>
                      <Rule value={value} total={total} />
                      <span className="mono">
                        {value} / {total}
                        {row === "prep" && tab === "armory"
                          ? " ★"
                          : row === "towers"
                            ? " mapped"
                            : ""}
                      </span>
                      <Link href={href(totk, tab, section(row))}>
                        {totk.tabs.find((t) => t.key === tab)?.name} →
                      </Link>
                    </div>
                  ))}
                </div>
              );
            if (!matches(row, query)) return null;
            return (
              <label className="road-step" key={row.id}>
                <span className="mono">
                  {String(phase.steps.indexOf(row) + 1).padStart(2, "0")}
                </span>
                <input
                  type="checkbox"
                  aria-label={row.name}
                  aria-describedby={"road-detail-" + row.id}
                  disabled={disabled}
                  checked={!!p[row.id]}
                  onChange={(event) =>
                    save({ [row.id]: Number(event.target.checked) })
                  }
                />
                <strong>{row.name}</strong>
                <span id={"road-detail-" + row.id}>{row.detail}</span>
              </label>
            );
          })}
        </section>
      ))}
    </div>
  );
}
