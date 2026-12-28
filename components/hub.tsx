import Link from "next/link";
import {
  type Archive,
  type Entry,
  type Game,
  stats,
  score,
} from "@/lib/games/model";
import { formatRating, isRating } from "@/lib/games/rating";
import { journey } from "@/lib/games/journey";
import { games, milestones, tracked } from "@/lib/games/registry";

export const href = (game: Game, tab?: string, item?: Pick<Entry, "name">) =>
  "/games/" +
  game.slug +
  (tab ? "?tab=" + tab : "") +
  (item ? "&find=" + encodeURIComponent(item.name) : "");
export const catalog = games.flatMap((game) =>
  game.tabs.flatMap((tab) =>
    tab.items
      .filter(
        (item) => tab.key !== "progression" || item.id.startsWith("road:"),
      )
      .map((item) => ({ game, tab, item })),
  ),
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
export function Hub({ archive }: { archive: Archive }) {
  const totals = games.map((g) => stats(milestones(g), archive[g.slug]));
  const pending = catalog.filter(
    ({ game, item }) => item.risk && !score(item, archive[game.slug]).done,
  );
  return (
    <>
      <section className="ledger knot">
        {games.map((g, n) => {
          const p = archive[g.slug],
            bar = totals[n];
          return (
            <div className="game-row" data-world={g.slug} key={g.slug}>
              <div>
                <Link className="g-name" href={href(g)}>
                  <em>0{n + 1}</em>{" "}
                  {g.slug === "botw" ? "The Legend of Zelda: " : ""}
                  {g.name}
                  {g.slug === "oot" ? " (Switch 2)" : ""}
                </Link>
                <div className="g-meta">
                  {g.meta}
                  {g.playing && (
                    <span className="playing">Currently Playing</span>
                  )}
                  {isRating(p.rating) && (
                    <span className="hub-score">
                      {" "}
                      · Atelier Score {formatRating(p.rating)} / 10
                    </span>
                  )}
                </div>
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
                <span className="mono">
                  {bar.completed} / {bar.total} logged · {bar.percent}%
                </span>
                <div className="track">
                  <div className="fill" style={{ width: bar.percent + "%" }} />
                </div>
              </div>
              <div className="row-action">
                <Link className="index" href={href(g)}>
                  Enter {href(g)} ↗
                </Link>
              </div>
            </div>
          );
        })}
      </section>
      <div className="digest-grid knot">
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
            const step =
              g.slug === "totk" && journey(archive.totk).active?.next;
            const target = step
              ? { tab: g.tabs[0], item: step }
              : catalog.find(
                  (x) =>
                    x.game === g &&
                    !score(x.item, archive[g.slug]).done &&
                    !x.item.id.startsWith("loot"),
                );
            return (
              target && (
                <Link
                  key={g.slug}
                  className="dense-row"
                  href={href(g, target.tab.key, target.item)}
                >
                  <span className="tag-game">{g.short}</span>
                  <span className="grow">{target.item.name}</span>→
                </Link>
              )
            );
          })}
        </section>
      </div>
    </>
  );
}
