import { decks, oilTier, quests } from "@/lib/games/cabinet";
import {
  CARDS,
  OILS,
  PHASES,
  QUADRANTS,
  SKILL_CATALOG,
} from "@/lib/games/data/continent";
import { stats, type Progress } from "@/lib/games/model";
import { Bar, Exhibit } from "./display";

function Dossier({ p }: { p: Progress }) {
  const fields = {
    Region: p.Region,
    "Level & Coin": [
      typeof p.Level === "number" && "Lv " + p.Level,
      typeof p.Crowns === "number" && p.Crowns.toLocaleString("en") + " Crowns",
    ]
      .filter(Boolean)
      .join(" · "),
    "Steel Sword": p["Steel sword"],
    "Silver Sword": p["Silver sword"],
    "Armor Set": p.Armor,
    "Roach Tack": p.Roach,
    "Ability points": p["Ability points"],
  };
  return (
    <section className="case">
      <div className="index">Character Dossier</div>
      <h2>Geralt of Rivia</h2>
      <dl className="dossier">
        {Object.entries(fields).map(([label, value]) => (
          <div key={label}>
            <dt className="index">{label}</dt>
            <dd>{value === "" ? "—" : (value ?? "—")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Build({ p }: { p: Progress }) {
  return (
    <section className="case">
      <div className="index">Active Build Matrix · 4 Quadrants</div>
      <h2>Mutagens &amp; Loadout</h2>
      <div className="quadrants">
        {QUADRANTS.map((q) => {
          const mutagen = String(p[q.id] || "");
          const color =
            mutagen.match(/Red|Blue|Green/)?.[0].toLowerCase() ?? "brown";
          return (
            <div className="case" key={q.id}>
              <h3 className="index" data-tree={color}>
                ◆ {mutagen || q.name.split(" (")[0]}
              </h3>
              {q.slots.map((slot) => {
                const skill = Object.values(SKILL_CATALOG).find(
                  (s) => s.name === p["slot" + slot.index],
                );
                return (
                  <p key={slot.index}>
                    {skill ? (
                      <>
                        {skill.name}{" "}
                        <span data-tree={skill.tree}>
                          · {skill.label.split(" •")[0]}
                        </span>
                      </>
                    ) : (
                      "—"
                    )}
                  </p>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Continent({ p, superior }: { p: Progress; superior: number }) {
  const cleared = stats(
    quests.filter((q) => q.risk),
    p,
  );
  const leaders = CARDS.filter((c) => c.row === "Leader" && p[c.id]).length;
  const heroes = CARDS.filter(
    (c) => c.abilities.includes("Hero") && p[c.id],
  ).length;
  return (
    <>
      <div className="case-grid duet knot">
        <Dossier p={p} />
        <Build p={p} />
      </div>
      <Exhibit
        title="Story Chronicle"
        note={
          "Missables Cleared · " + cleared.completed + " / " + cleared.total
        }
      >
        <div className="case-grid chronicle">
          {PHASES.map((phase) => {
            const { completed, total } = stats(
              quests.filter(
                (i) => i.filter === phase.short + " · " + phase.label,
              ),
              p,
            );
            return (
              <div className="case" key={phase.short}>
                <div className="index">{phase.short}</div>
                <h3>
                  {phase.label === "DLCs"
                    ? "Hearts of Stone & Blood and Wine"
                    : phase.label}
                </h3>
                <Bar value={completed} total={total} />
              </div>
            );
          })}
        </div>
      </Exhibit>
      <div className="case-grid duet knot">
        <section className="case">
          <div className="index">
            Gwent Cabinet · Leaders {leaders} / 22 · Heroes {heroes} / 25
          </div>
          <h2>Faction Decks</h2>
          <div className="quadrants">
            {decks(p).map((d) => (
              <div key={d.name} className="case">
                <h3>{d.name}</h3>
                <p>
                  {d.unique} / {d.names} distinct cards
                </p>
                <Bar value={d.copies} total={d.total} />{" "}
                <span className="mono">copies</span>
              </div>
            ))}
          </div>
        </section>
        <section className="case">
          <div className="index">
            Alchemical Blade Oil Rack · {superior} / 12 Superior
          </div>
          <h2>Blade Oils</h2>
          {["Silver Sword", "Steel Sword"].map((sword) => (
            <div key={sword}>
              <h3 className="subcase index">{sword}</h3>
              <div className="oil-rack">
                {OILS.filter((o) => o.sword === sword).map((o) => {
                  const tier = oilTier(p, o.id);
                  return (
                    <div
                      className="case vial"
                      key={o.id}
                      data-tier={tier.split(" ")[0]}
                    >
                      <p>{o.name}</p>
                      <span className="index">{tier}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
