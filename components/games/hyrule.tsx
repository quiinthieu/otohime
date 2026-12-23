import { relics, arms, recipes, armory } from "@/lib/games/cabinet";
import { distinct, stats, type Progress } from "@/lib/games/model";
import { Bar, Exhibit, Relic } from "./display";
import { Gallery } from "./gallery";

export function Hyrule({ p, maxed }: { p: Progress; maxed: number }) {
  return (
    <>
      <Exhibit
        title="Trophy & Medal Pedestal"
        note={
          relics.filter(([id]) => p[id]).length +
          " of 5 completionist relics earned"
        }
      >
        <div className="case-grid pedestal">
          {relics.map(([id, name, detail]) => (
            <Relic key={id} name={name} earned={!!p[id]} detail={detail} />
          ))}
        </div>
        <h3 className="subcase index">Legendary Arms</h3>
        <div className="case-grid six">
          {arms.map(([id, name]) => (
            <Relic key={id} name={name} earned={!!p[id]} />
          ))}
        </div>
      </Exhibit>
      <Exhibit
        title="Unified Armory & Great Fairy Mastery"
        note={maxed + " of 24 armor groups maxed ★★★★"}
      >
        <Gallery cases={armory(p)} />
      </Exhibit>
      <Exhibit
        title="Hyrule Cookbook"
        note={stats(recipes, p).completed + " of 53 dishes prepared"}
      >
        <div className="case-grid six cookbook">
          {distinct(recipes.map((i) => i.group)).map((group) => {
            const entries = recipes.filter((i) => i.group === group);
            const { completed, total } = stats(entries, p);
            return (
              <details key={group} className="case">
                <summary>
                  <span>{group}</span>
                  <Bar value={completed} total={total} />
                </summary>
                {entries.map((i) => (
                  <div className="recipe" key={i.id}>
                    <strong>
                      {p[i.id] ? "✦" : "◇"} {i.name}
                    </strong>
                    <p>{i.detail}</p>
                  </div>
                ))}
              </details>
            );
          })}
        </div>
      </Exhibit>
    </>
  );
}
