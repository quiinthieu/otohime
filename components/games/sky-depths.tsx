import { keyGear, showcase, skyArmory } from "@/lib/games/cabinet";
import {
  counters,
  depths,
  fabrics,
  medals,
  story,
  tears,
  towers,
} from "@/lib/games/data/totk";
import { journey } from "@/lib/games/journey";
import { stats, type Progress } from "@/lib/games/model";
import { Bar, Exhibit, Relic } from "./display";
import { Gallery } from "./gallery";

export function SkyDepths({ p }: { p: Progress }) {
  const { chapters, completed, total } = journey(p);
  const cases = skyArmory(p);
  const pieces = cases.flatMap((g) => g.pieces);
  const gear = keyGear(p);
  const found = (items: { id: string }[]) =>
    items.filter((i) => p[i.id]).length;
  const source = (name: string) => fabrics.filter((i) => i.source === name);
  const layers = [
    { name: "Sky", groups: ["Sky & Surface"] },
    { name: "Surface", groups: ["Surface", "Across Hyrule"] },
    { name: "Depths", groups: ["Depths & Devices"] },
  ];
  return (
    <>
      <Exhibit
        title="Progression Journey"
        note={completed + " / " + total + " steps"}
      >
        <ol className="road-exhibit">
          {chapters.map((phase) => (
            <li key={phase.number}>
              <div className="index">
                {phase.number} ·{" "}
                {!phase.next
                  ? "Completed"
                  : phase.completed
                    ? "In Progress"
                    : "Up Next"}
              </div>
              <h3>{phase.title}</h3>
              <Bar value={phase.completed} total={phase.total} />
            </li>
          ))}
        </ol>
      </Exhibit>
      <Exhibit
        title="Three-Layer Exploration Ledger"
        note="120 surface shrines · 32 sky shrines"
      >
        <div className="case-grid layers">
          {layers.map(({ name, groups }, index) => (
            <section key={name} className="case">
              <h3>
                <small>0{index + 1}</small>
                {name}
              </h3>
              {name === "Sky" && (
                <div className="layer-entry">
                  Skyview Towers
                  <Bar
                    value={stats(towers, p).completed}
                    total={towers.length}
                  />
                </div>
              )}
              {counters
                .filter((i) => groups.includes(i.group))
                .map((i) => (
                  <div key={i.id} className="layer-entry">
                    {i.id === "energy"
                      ? "Energy Cells · wells upgraded"
                      : i.id === "koroks"
                        ? "Korok Seeds · sky & surface"
                        : i.name}
                    <Bar value={Number(p[i.id] || 0)} total={i.limit} />
                  </div>
                ))}
            </section>
          ))}
        </div>
      </Exhibit>
      <Exhibit title="Story & Geoglyph Chronicle" note="Chapter progress">
        <div className="case-grid">
          {[story, tears, depths].map((items) => (
            <div className="case" key={items[0].group}>
              <h3>{items[0].group}</h3>
              <Bar value={stats(items, p).completed} total={items.length} />
            </div>
          ))}
        </div>
      </Exhibit>
      <Exhibit
        title="Monster Medal & Relic Pedestal"
        note="Monster-Control Crew"
      >
        <div className="case-grid six">
          {medals.map((i) => (
            <Relic
              key={i.id}
              name={i.name}
              detail={i.detail}
              earned={!!p[i.id]}
            />
          ))}
        </div>
        <h3 className="subcase index">Relics & abilities</h3>
        <div className="case-grid">
          {[...story, ...depths]
            .filter((i) =>
              ["paraglider", "master-sword", "autobuild"].includes(i.id),
            )
            .map((i) => (
              <Relic key={i.id} name={i.name} earned={!!p[i.id]} />
            ))}
        </div>
      </Exhibit>
      <Exhibit
        title="Armory"
        note={
          pieces.filter((i) => i.acquired).length +
          " of " +
          pieces.length +
          " pieces collected · " +
          pieces.filter((i) => i.maxed).length +
          " at four stars"
        }
      >
        <Gallery
          cases={cases}
          collapsible
          filters={["All", "Collected", "Maxed ★★★★", "Amiibo", "In-Game Only"]}
        />
      </Exhibit>
      <Exhibit
        title="Paraglider Fabrics"
        note={
          found(fabrics) +
          " of " +
          fabrics.length +
          " · In-Game " +
          found(source("In-Game")) +
          "/" +
          source("In-Game").length +
          " · Amiibo-Exclusive " +
          found(source("Amiibo-Exclusive")) +
          "/" +
          source("Amiibo-Exclusive").length
        }
      >
        <Gallery
          cases={showcase(fabrics, p)}
          className="fabrics"
          label="Fabric filter"
          filters={["All", "Collected", "In-Game", "Amiibo-Exclusive"]}
        />
      </Exhibit>
      <Exhibit
        title="Legendary, Amiibo & Key Gear"
        note={
          found(gear.flatMap((g) => g.pieces)) +
          " of " +
          gear.flatMap((g) => g.pieces).length +
          " keepsakes"
        }
      >
        <Gallery
          cases={gear}
          collapsible
          className="gear-pedestal"
          label="Gear filter"
          filters={["All", "Collected"]}
        />
      </Exhibit>
    </>
  );
}
