import Link from "next/link";
import type { Archive } from "@/lib/games/model";
import { formatRating } from "@/lib/games/rating";
import { summarize } from "@/lib/games/cabinet";
import { SkyDepths } from "./sky-depths";
import { Hyrule } from "./hyrule";
import { Temple } from "./temple";
import { Continent } from "./continent";
import { Exhibit } from "./display";

type Summary = ReturnType<typeof summarize>;
const month = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function Orbit({ percent }: { percent: number }) {
  return (
    <div className="orbit-dial">
      <svg viewBox="0 0 70 70" aria-hidden="true" fill="none" strokeWidth="2.6">
        <circle cx="35" cy="35" r="32" stroke="var(--rule)" />
        <circle
          cx="35"
          cy="35"
          r="32"
          stroke="var(--accent)"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - percent}
          transform="rotate(-90 35 35)"
        />
      </svg>
      <span>{percent}%</span>
    </div>
  );
}

function AtelierScore({ rating }: { rating: number }) {
  return (
    <div className="atelier-score">
      <span className="index">Atelier Score</span>
      <strong>
        {formatRating(rating)} <small>/ 10</small>
      </strong>
    </div>
  );
}

function Folio({
  summary,
  updatedAt,
}: {
  summary: Summary;
  updatedAt: Record<string, string>;
}) {
  const { worlds, total, completed, percent, stars, copies, skulls } = summary;
  const { featured, earnedCount } = summary;
  return (
    <>
      <header>
        <div className="index">Room 04 · Collector&apos;s Cabinet</div>
        <h1>Worlds &amp; Milestones</h1>
        <div className="folio-intro">
          <p>
            Long-form worlds I love completing to the last relic, song, and
            card. Each cabinet holds a little of what I’ve found along the way.
          </p>
          <span className="index">
            {worlds.length} Worlds · {total.toLocaleString("en")} Milestones
          </span>
        </div>
      </header>
      <dl className="folio-strip">
        {[
          [
            completed,
            total.toLocaleString("en"),
            "Milestones Completed · " + percent + "%",
          ],
          [stars, summary.starLimit + " ★", "Great Fairy Armor Stars"],
          [copies, 255, "Gwent Copies Collected"],
          [skulls, 100, "Gold Skulltulas Found"],
        ].map(([n, max, label]) => (
          <div key={label}>
            <dt className="index">{label}</dt>
            <dd>
              {n} <small>/ {max}</small>
            </dd>
          </div>
        ))}
      </dl>
      <div className="case-grid world-plates knot">
        {worlds.map(
          (
            {
              game,
              completed,
              total,
              percent,
              description,
              rating,
              review,
              disciplines,
              earned,
            },
            i,
          ) => {
            const date = updatedAt[game.slug];
            return (
              <article
                className="case world-plate"
                data-world={game.slug}
                key={game.slug}
              >
                <div className="plate-meta">
                  <div>
                    <em>0{i + 1}</em>
                    {game.playing && (
                      <span className="playing">Currently Playing</span>
                    )}
                    <div className="index">{game.meta}</div>
                  </div>
                  <Orbit percent={percent} />
                </div>
                <h2>{game.name}</h2>
                <p>
                  {completed} of {total} milestones logged. {description}
                </p>
                {(rating || review) && (
                  <div className="plate-verdict">
                    {rating && <AtelierScore rating={rating} />}
                    {review && <blockquote>{review}</blockquote>}
                  </div>
                )}
                <div className="relic-tags">
                  {earned.slice(0, 2).map((name) => (
                    <span className="earned" key={name}>
                      ✦ {name}
                    </span>
                  ))}
                  {Object.entries(disciplines)
                    .slice(1)
                    .map(([label, value]) => (
                      <span key={label}>
                        {label} {value}
                      </span>
                    ))}
                </div>
                <div className="plate-foot index">
                  <span>
                    {date
                      ? "Updated " + month.format(new Date(date))
                      : "Archive Ready"}
                  </span>
                  <Link
                    href={"/games/" + game.slug}
                    aria-label={"View Exhibition · " + game.name}
                  >
                    View Exhibition ↗
                  </Link>
                </div>
              </article>
            );
          },
        )}
      </div>
      <Exhibit
        title="Earned Highlights"
        note={
          earnedCount > featured.length
            ? `Showing ${featured.length} of ${earnedCount} earned milestones across ${worlds.length} worlds`
            : "Trophy Shelf"
        }
      >
        {featured.length ? (
          <div className="case-grid trophy-shelf">
            {featured.map(({ game, name }) => (
              <Link
                className="case earned"
                key={game.slug + name}
                href={"/games/" + game.slug}
              >
                <div className="index">{game.short} ↗</div>
                <h3>✦ {name}</h3>
              </Link>
            ))}
          </div>
        ) : (
          <p className="case">
            The first space is waiting for a relic. Medals, finished sets and
            rare finds will gather here.
          </p>
        )}
      </Exhibit>
    </>
  );
}

export function VisitorShowcase({
  archive,
  updatedAt,
  slug,
  tab,
  find,
}: {
  archive: Archive;
  updatedAt: Record<string, string>;
  slug?: string;
  tab?: string;
  find?: string;
}) {
  const summary = summarize(archive);
  if (!slug)
    return (
      <main className="cabinet">
        <Folio summary={summary} updatedAt={updatedAt} />
      </main>
    );
  const index = summary.worlds.findIndex((w) => w.game.slug === slug);
  const { game, disciplines, percent, rating, review } = summary.worlds[index];
  const match = game.tabs
    .find((t) => t.key === tab)
    ?.items.find((i) => i.name === find);
  return (
    <main className="cabinet" data-world={slug}>
      <nav aria-label="Games" className="index">
        <Link className="nav-item" href="/games">
          All Worlds
        </Link>
        {summary.worlds.map(({ game: g }) => (
          <Link
            className="nav-item"
            key={g.slug}
            aria-current={g.slug === slug ? "page" : undefined}
            href={"/games/" + g.slug}
          >
            {g.short}
          </Link>
        ))}
      </nav>
      <header className="exhibition-title">
        <div>
          <div className="index">
            Exhibition 0{index + 1} · {game.meta}
          </div>
          {game.playing && <span className="playing">Currently Playing</span>}
          <h1>{game.name}</h1>
          <div className="disciplines">
            {Object.entries(disciplines).map(([label, value]) => (
              <span key={label}>
                {label} <b>{value}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="exhibition-marks">
          {rating && <AtelierScore rating={rating} />}
          <Orbit percent={percent} />
        </div>
      </header>
      {review && (
        <aside className="public-verdict">
          <div className="index">Public Verdict</div>
          <blockquote>{review}</blockquote>
        </aside>
      )}
      {match && (
        <aside className="case catalog-match">
          <div className="index">{match.group}</div>
          <h2>{match.name}</h2>
          <p>{match.detail}</p>
        </aside>
      )}
      {slug === "totk" && <SkyDepths p={archive.totk} />}
      {slug === "botw" && <Hyrule p={archive.botw} maxed={summary.maxed} />}
      {slug === "oot" && <Temple p={archive.oot} />}
      {slug === "witcher-3" && (
        <Continent p={archive[slug]} superior={summary.superior} />
      )}
    </main>
  );
}
