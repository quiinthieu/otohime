import Link from "next/link";
import { useState } from "react";
import {
  distinct,
  keys,
  lines,
  score,
  stats,
  type Game,
  type Entry,
  type Progress,
} from "@/lib/games/model";
import {
  PHASES,
  INGREDIENT_TIPS,
  order,
  cutoffs,
} from "@/lib/games/data/continent";
import { SECTIONS, rupees, ALL_FAIRY_FEES } from "@/lib/games/data/temple";
import { journal } from "@/lib/games/data/totk";
import { tracked } from "@/lib/games/registry";
import { href, matches } from "./hub";
import { ProgressionJourney } from "./games/progression-journey";
import { Dialog } from "./dialogs";
import {
  Build,
  Child,
  Counter,
  fee,
  Snapshot,
  Song,
  type Controls,
} from "./extras";

function Guide({ paragraphs }: { paragraphs: string[] }) {
  return (
    <article className="panel inset stack">
      {paragraphs.map((s, n) =>
        n === 0 || /^\d+\. |^#/.test(s) ? (
          <h3 key={n}>{s}</h3>
        ) : (
          <p key={n}>{s}</p>
        ),
      )}
    </article>
  );
}
function Stars({
  id,
  name,
  p,
  disabled,
  save,
}: { id: string; name: string } & Pick<Controls, "p" | "disabled" | "save">) {
  return (
    <div className="stars">
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          disabled={disabled}
          aria-label={name + " ★" + n}
          aria-pressed={Number(p[id]) >= n}
          className={"star-btn " + (Number(p[id]) >= n ? "lit" : "")}
          onClick={() => save({ [id]: p[id] === n ? 0 : n })}
        >
          ★{n}
        </button>
      ))}
    </div>
  );
}

// Armory, fabric and gear pills; other tabs filter by each entry's category.
function pass(pill: string, i: Entry, p: Progress) {
  const rules: Record<string, boolean> = {
    All: true,
    "In-Game": i.source === "In-Game",
    Amiibo: !!i.source?.includes("Amiibo"),
    "Amiibo-Exclusive": i.source === "Amiibo-Exclusive",
    Upgradeable: !!i.upgrade,
    "Non-upgradeable": !i.upgrade,
    "Maxed ★★★★": !!i.upgrade && p[i.upgrade] === 4,
    Owned: !!p[i.id],
    Missing: !p[i.id],
  };
  return rules[pill] ?? i.filter === pill;
}

function EntryRow({
  item,
  p,
  save,
  disabled,
  filter,
}: { item: Entry; filter: boolean } & Controls) {
  const { done, value, max } = score(item, p);
  const id = item.id;
  const ids = keys(item);
  if (item.limit)
    return (
      <div className="dense-row exploration-row">
        <div>
          <strong>{item.name}</strong>
          {item.detail && <p>{item.detail}</p>}
        </div>
        <Counter
          editable
          disabled={disabled}
          name={item.name}
          value={value}
          max={max}
          onChange={(v) => save({ [id]: v })}
        />
      </div>
    );
  const refOnly = id.startsWith("loot");
  return (
    <div className={"entry " + (done ? "done" : "")}>
      {!item.copies && !item.bean && !refOnly && (
        <input
          type="checkbox"
          aria-label={item.name}
          checked={!!p[id]}
          disabled={disabled}
          onChange={() => save({ [id]: Number(!p[id]) })}
        />
      )}
      <div className="grow">
        <strong>{item.name}</strong>
        {filter && <span className="tag-game">{item.filter}</span>}
        {item.slot && <span className="tag-game">{item.slot}</span>}
        {item.source && (
          <span className={item.source === "In-Game" ? "tag-game" : "tag-cut"}>
            {item.source}
          </span>
        )}
        {item.fairy && <span className="tag-game">{fee(p, id)}</span>}
        {item.tags?.map((tag) => (
          <span
            key={tag}
            className={
              tag === "CUTOFF"
                ? "danger"
                : /MISSABLE|BRANCH|CHILD ONLY/.test(tag)
                  ? "tag-cut"
                  : "tag-game"
            }
          >
            {tag}
          </span>
        ))}
        <p>{item.detail}</p>
        {item.copies && max > 1 && (
          <details>
            <summary>Copy locations</summary>
            {item.copies.map((c) => (
              <label key={c.id} className="copy">
                <input
                  type="checkbox"
                  disabled={disabled}
                  checked={!!p[c.id]}
                  onChange={() => save({ [c.id]: Number(!p[c.id]) })}
                />
                {c.location}
              </label>
            ))}
          </details>
        )}
      </div>
      {item.upgrade && (
        <Stars
          id={item.upgrade}
          name={item.name}
          p={p}
          save={save}
          disabled={disabled}
        />
      )}
      {item.slot && !item.upgrade && (
        <span
          className="tag-cut fixed-mark"
          title="Great Fairies cannot upgrade this"
        >
          Fixed · No Fairies
        </span>
      )}
      {item.bean && (
        <div className="actions">
          {ids.map((id, n) => (
            <label className="copy" key={id}>
              <input
                disabled={disabled}
                type="checkbox"
                checked={!!p[id]}
                onChange={() => save({ [id]: Number(!p[id]) })}
              />
              {n ? "Bugs" : "Bean"}
            </label>
          ))}
        </div>
      )}
      {item.copies && (
        <Counter
          disabled={disabled}
          name={item.name}
          max={max}
          value={value}
          onChange={(v) => {
            const id =
              v > value
                ? ids.find((id) => !p[id])
                : ids.reverse().find((id) => p[id]);
            if (id) save({ [id]: Number(v > value) });
          }}
        />
      )}
    </div>
  );
}
function GroupNote({ group }: { group: string }) {
  const section = SECTIONS.find((s) => s.title === group);
  const phase = PHASES.find((p) => p.groups.some((g) => g.title === group));
  const found = phase?.groups.find((g) => g.title === group);
  const note = section
    ? lines(
        section.note,
        section.warning,
        section.footerCallout?.title,
        section.footerCallout?.body,
      )
    : phase
      ? lines(
          phase.title,
          phase.groups[0].title === group && phase.banner,
          found && "callout" in found && found.callout?.html,
        )
      : "";
  return note ? <p className="inset note">{note}</p> : null;
}
export function TrackerView({
  game,
  tab,
  find,
  ...controls
}: Controls & { game: Game; tab?: string; find?: string }) {
  const { p, owner, save, disabled } = controls;
  const [query, search] = useState(find || ""),
    [category, choose] = useState("All"),
    [hide, toggle] = useState(false),
    [risk, onlyRisk] = useState(false),
    [modal, show] = useState("");
  const current = game.tabs.find((t) => t.key === tab) ?? game.tabs[0];
  const { items, key } = current;
  const total = stats(tracked(current), p),
    upgrade = key === "stars";
  const progression = key === "progression";
  const filtered = items.filter(
    (i) =>
      pass(category, i, p) &&
      (!hide || !score(i, p).done) &&
      (!risk || i.risk) &&
      matches(i, query),
  );
  const groups = distinct(filtered.map((i) => i.group));
  const visited = String(p.order || "")
    .split(",")
    .filter(Boolean);
  const guides: Record<string, string[]> = {
    "Cutoffs Guide": cutoffs,
    "Quest order": order,
    "Farming tips": Object.entries(INGREDIENT_TIPS).map(
      ([k, v]) => k + " — " + v,
    ),
  };
  const choices =
    key === "quests"
      ? ["Cutoffs Guide", "Quest order"]
      : key === "oils"
        ? ["Farming tips"]
        : [];
  const tabs = (
    <div className="mode-bar knot">
      <div className="seg">
        {game.tabs.map((t) => (
          <Link
            key={t.key}
            className={"seg-item " + (key === t.key ? "on" : "")}
            href={href(game, t.key)}
          >
            {t.name}
            {t.items.length > 0 && (
              <span className="seg-cnt">
                {t.key === "gwent"
                  ? "173 + 7"
                  : t.key === "loot" || t.key === "skills"
                    ? ""
                    : t.items.length}
              </span>
            )}
          </Link>
        ))}
      </div>
      {!progression && !!items.length && (
        <b className="mono">
          {upgrade &&
            items.reduce((n, i) => n + Number(p[i.id] || 0), 0) + " / 280 ★ · "}
          {key === "armory" &&
            items.filter((i) => p[i.id]).length +
              " collected · " +
              items.reduce((n, i) => n + Number(p[i.upgrade!] || 0), 0) +
              " / " +
              items.filter((i) => i.upgrade).length * 4 +
              " ★ · "}
          {total.completed} / {total.total}{" "}
          {upgrade ? "★★★★ maxed" : "complete"}
        </b>
      )}
    </div>
  );
  if (progression)
    return (
      <>
        {tabs}
        {owner && <ProgressionJourney {...controls} find={find} />}
      </>
    );
  return (
    <>
      {tabs}
      {!!items.length && (
        <section className="filters">
          <div className="filter-strip">
            <input
              type="search"
              className="search-input"
              aria-label="Search tracker"
              placeholder={"Search " + current.name.toLowerCase() + "…"}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {choices.map((name) => (
              <button key={name} className="btn-sm" onClick={() => show(name)}>
                {name}
              </button>
            ))}
            {["quests", "gwent"].includes(key) && (
              <label>
                <input
                  type="checkbox"
                  checked={risk}
                  onChange={() => onlyRisk(!risk)}
                />{" "}
                Missables only
              </label>
            )}
            <label>
              <input
                type="checkbox"
                checked={hide}
                onChange={() => toggle(!hide)}
              />{" "}
              {upgrade ? "Hide Maxed ★★★★" : "Hide Completed"}
            </label>
          </div>
          <div className="pills">
            {(
              current.pills ?? ["All", ...distinct(items.map((i) => i.filter))]
            ).map((c) => (
              <button
                key={c}
                className={"fp " + (category === c ? "on" : "")}
                aria-pressed={category === c}
                onClick={() => choose(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </section>
      )}
      {key === "journal" && <Snapshot fields={journal} {...controls} />}
      {key === "armory" && (
        <p className="note">
          Check a piece when found. Tap its current star to return to base.
          Upgradeable pieces count as complete at four stars. Fixed pieces
          cannot be upgraded by Great Fairies and count once collected.
        </p>
      )}
      {key === "child" && <Child {...controls} />}
      {key === "fees" && (
        <>
          <Guide
            paragraphs={[
              "Great Fairy Fountains",
              "The fee follows visit order. Mark fountains below in the order you found them.",
              ...visited.map(
                (id, n) =>
                  n +
                  1 +
                  ". " +
                  game.tabs[0].items.find((i) => i.id === id)?.name +
                  " · " +
                  ALL_FAIRY_FEES[n].fee +
                  "R",
              ),
              "Child fountains · " +
                ALL_FAIRY_FEES.slice(0, visited.length).reduce(
                  (total, f) => total + f.fee,
                  0,
                ) +
                "R spent of 175R",
              ...(current.guide ?? []),
            ]}
          />
          {game.tabs[0].items
            .filter((i) => i.fairy)
            .map((item) => (
              <EntryRow
                key={item.id}
                item={item}
                filter={false}
                {...controls}
              />
            ))}
          <Guide paragraphs={rupees} />
        </>
      )}
      {key === "song" && <Song {...controls} />}
      {key === "dlc" && <Guide paragraphs={current.guide ?? []} />}
      {key === "gwent" && (
        <p className="note">
          173 cards + 7 neutral special and weather cards ·{" "}
          {items.reduce((n, i) => n + score(i, p).value, 0)} / 255 copies
        </p>
      )}
      {key === "skills" && <Build {...controls} />}
      {key === "loot" && !query && category === "All" && (
        <Snapshot {...controls} />
      )}
      {!!items.length && !groups.length && (
        <p>No results. Try another filter or search.</p>
      )}
      <div
        className={
          upgrade || key === "armory" || key === "exploration"
            ? "upgrade-grid knot"
            : "checklist knot"
        }
      >
        {groups.map((group) => {
          const rows = filtered.filter((i) => i.group === group),
            all = items.filter((i) => i.group === group);
          const armory = key === "armory";
          const complete = all.every((i) =>
            armory ? !!p[i.id] : score(i, p).done,
          );
          return (
            <details
              key={group}
              open={
                !["journey", "armory", "fabrics", "items"].includes(key) ||
                groups[0] === group ||
                !!query ||
                category !== "All"
              }
              className="armor-card"
              id={all[0].bean ? "beans" : undefined}
            >
              <summary className="armor-head">
                <span>
                  <span className="armor-title">{group}</span>
                  <small className="mono">
                    {" "}
                    {all[0].id.startsWith("loot")
                      ? all.length + " entries"
                      : "· " + stats(all, p).completed + "/" + all.length}
                  </small>
                  {armory && (
                    <span className="armor-bonus">
                      {all.filter((i) => p[i.id]).length} collected ·{" "}
                      {all[0].upgrade
                        ? all.reduce(
                            (n, i) => n + Number(p[i.upgrade!] || 0),
                            0,
                          ) +
                          " / " +
                          all.length * 4 +
                          " ★"
                        : "Fixed · No Fairies"}
                    </span>
                  )}
                  {upgrade && (
                    <span className="armor-bonus">{all[0].detail}</span>
                  )}
                </span>
                {owner && (upgrade || key === "gear" || armory) && (
                  <button
                    className="btn-sm"
                    disabled={disabled}
                    onClick={(e) => {
                      e.preventDefault();
                      save(
                        Object.fromEntries(
                          all.map((i) => [
                            i.id,
                            complete ? 0 : upgrade ? 4 : 1,
                          ]),
                        ),
                      );
                    }}
                  >
                    {complete
                      ? "Clear set"
                      : upgrade
                        ? "Max set"
                        : "Collect set"}
                  </button>
                )}
                {owner && armory && all[0].upgrade && (
                  <button
                    className="btn-sm"
                    disabled={disabled || all.every((i) => score(i, p).done)}
                    onClick={(e) => {
                      e.preventDefault();
                      save(Object.fromEntries(all.map((i) => [i.upgrade!, 4])));
                    }}
                  >
                    Max set
                  </button>
                )}
              </summary>
              <GroupNote group={group} />
              {upgrade ? (
                <>
                  {rows.map((i) => (
                    <div key={i.id} className="piece-row">
                      {i.name}
                      <Stars id={i.id} name={i.name} {...controls} />
                    </div>
                  ))}
                  <div className="mat-bar">
                    {all[0].tiers?.map((m, n) => (
                      <span
                        key={n}
                        className={
                          "mat-pill " +
                          (all.every((i) => Number(p[i.id]) > n) ? "done" : "")
                        }
                      >
                        ★{n + 1} {m}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                rows.map((item) => (
                  <EntryRow
                    key={item.id}
                    item={item}
                    filter={key === "loot" || key === "gear"}
                    {...controls}
                  />
                ))
              )}
            </details>
          );
        })}
      </div>
      {modal && (
        <Dialog title={modal} close={() => show("")}>
          <Guide paragraphs={guides[modal]} />
        </Dialog>
      )}
    </>
  );
}
