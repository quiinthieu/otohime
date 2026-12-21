import Link from "next/link";
import {
  type Archive,
  type Entry,
  type Game,
  stats,
  score,
} from "@/lib/games/model";
import { games, tracked } from "@/lib/games/registry";

export const href = (game: Game, tab?: string, item?: Entry) =>
  "/games/" +
  game.slug +
  (tab ? "?tab=" + tab : "") +
  (item ? "&find=" + encodeURIComponent(item.name) : "");
export const catalog = games.flatMap((game) =>
  game.tabs.flatMap((tab) => tab.items.map((item) => ({ game, tab, item }))),
);
export function matches(i: Entry, q: string) {
  return [
    i.name,
    i.group,
    i.filter,
    i.detail,
    ...(i.tags ?? []),
    ...(i.tiers ?? []),
  ]
    .join(" ")
    .toLowerCase()
    .includes(q.toLowerCase().trim());
}
export function Hub({
  archive,
  owner,
  openImport,
  exportAll,
}: {
  archive: Archive;
  owner: boolean;
  openImport: () => void;
  exportAll: () => void;
}) {
  const totals = games.map((g) =>
    stats(g.tabs.flatMap(tracked), archive[g.slug]),
  );
  const done = totals.reduce((n, t) => n + t.completed, 0),
    total = totals.reduce((n, t) => n + t.total, 0);
  const pending = catalog.filter(
    ({ game, item }) => item.risk && !score(item, archive[game.slug]).done,
  );
  const kpis = [
    [
      "Active games",
      String(games.length).padStart(2, "0"),
      "Switch · Switch 2 · Next-Gen",
    ],
    [
      "Tracked items",
      done + " / " + total,
      ((done * 100) / total).toFixed(1) + "% combined progress",
    ],
    ["Missables ahead", pending.length, "Child-only items & Witcher cutoffs"],
    [
      "Sync status",
      "Live",
      owner ? "Neon Postgres · Owner" : "Neon Postgres · Public View",
    ],
  ];
  return (
    <>
      <div className="kpi-grid">
        {kpis.map(([label, value, detail]) => (
          <div className="kpi" key={label}>
            <div className="kpi-k">{label}</div>
            <div className="kpi-v">{value}</div>
            <div className="kpi-d">{detail}</div>
          </div>
        ))}
      </div>
      <section className="panel">
        <h2 className="panel-head">
          Active Playthrough Matrix
          <span className="mono hide-sm">
            {games.length} Games ·{" "}
            {
              games.flatMap((g) => g.tabs).filter((t) => tracked(t).length)
                .length
            }{" "}
            Trackers
          </span>
        </h2>
        {games.map((g, n) => {
          const p = archive[g.slug],
            bar = totals[n];
          return (
            <div className="game-row" key={g.slug}>
              <div>
                <Link className="g-name" href={href(g)}>
                  {g.slug === "botw" ? "The Legend of Zelda: " : ""}
                  {g.name}
                  {g.slug === "oot" ? " (Switch 2)" : ""}
                </Link>
                <div className="g-meta">{g.meta}</div>
              </div>
              <div className="sub-links">
                {g.tabs.map((t) => {
                  if (!t.chip) return null;
                  const count = stats(
                    t.key === "loot"
                      ? g.tabs
                          .filter((t) => ["loot", "skills"].includes(t.key))
                          .flatMap(tracked)
                      : tracked(t),
                    p,
                  );
                  return (
                    <Link
                      key={t.key}
                      className="sub-link"
                      href={href(g, t.key)}
                    >
                      {t.chip}
                      <b>
                        {count.completed}/{count.total}
                      </b>
                    </Link>
                  );
                })}
                {g.slug === "oot" && (
                  <>
                    <Link
                      className="sub-link"
                      href={href(g, "child") + "#skulls"}
                    >
                      Skulltulas <b>{p.skulltulas || 0}/100</b>
                    </Link>
                    <Link
                      className="sub-link"
                      href={href(g, "child") + "#beans"}
                    >
                      Beans{" "}
                      <b>
                        {
                          g.tabs[0].items.filter((i) => i.bean && p[i.id])
                            .length
                        }
                        /8
                      </b>
                    </Link>
                  </>
                )}
              </div>
              <div className="bar-stack">
                <div className="bar-top">
                  Overall{" "}
                  <b className="mono">
                    {((100 * bar.completed) / bar.total).toFixed(1)}%
                  </b>
                </div>
                <div className="track">
                  <div className="fill" style={{ width: bar.percent + "%" }} />
                </div>
              </div>
              <div className="row-action">
                <Link className="btn-sm" href={href(g)}>
                  Open Tracker →
                </Link>
              </div>
            </div>
          );
        })}
      </section>
      <div className="digest-grid">
        <section className="panel">
          <h2 className="panel-head">
            Upcoming Missables <span className="mono">{pending.length}</span>
          </h2>
          <div className="scroll">
            {pending.map(({ game, tab, item }) => (
              <Link
                className="dense-row"
                key={item.id}
                href={href(game, tab.key, item)}
              >
                <span className="tag-cut">{game.short}</span>
                <span className="grow">{item.name}</span>↗
              </Link>
            ))}
            {!pending.length && <p className="dense-row">All caught up.</p>}
          </div>
        </section>
        <section className="panel">
          <h2 className="panel-head">Quick Targets</h2>
          {games.map((g) => {
            const next = catalog.find(
              (x) =>
                x.game === g &&
                !score(x.item, archive[g.slug]).done &&
                !x.item.id.startsWith("loot"),
            );
            return (
              next && (
                <Link
                  key={g.slug}
                  className="dense-row"
                  href={href(g, next.tab.key, next.item)}
                >
                  <span className="tag-game">{g.short}</span>
                  <span className="grow">{next.item.name}</span>→
                </Link>
              )
            );
          })}
          <div className="dense-row">
            <button className="btn-sm" onClick={openImport}>
              Gemini Imports
            </button>
            <button className="btn-sm" onClick={exportAll}>
              Export All JSON
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
