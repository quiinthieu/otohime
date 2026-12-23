import { children, plots, rewards } from "@/lib/games/cabinet";
import { ALL_FAIRY_FEES, SECTIONS } from "@/lib/games/data/temple";
import { stats, type Progress } from "@/lib/games/model";
import { Bar, Exhibit, Relic } from "./display";

export function Temple({ p }: { p: Progress }) {
  const song = String(p.song || "");
  const fairies = children.filter((i) => i.fairy);
  const order = Array.from(
    new Set([...String(p.order || "").split(","), ...fairies.map((i) => i.id)]),
  ).filter((id) => id && p[id]);
  const cost = order.reduce((sum, _, i) => sum + ALL_FAIRY_FEES[i].fee, 0);
  return (
    <>
      <Exhibit
        title="Gold Skulltula Reward Ladder"
        note={(p.skulltulas || 0) + " / 100 found"}
      >
        <div className="case-grid six">
          {rewards.map(({ name, threshold }) => (
            <Relic
              key={name}
              name={name}
              earned={Number(p.skulltulas || 0) >= threshold}
              detail={String(threshold)}
            />
          ))}
        </div>
      </Exhibit>
      <div className="case-grid duet knot">
        <section className="case thoughts">
          <h2>Fairy Thoughts</h2>
          <p>{p.thoughts || 0} / 999</p>
        </section>
        <section className="case">
          <h2>Scarecrow’s Song</h2>
          <div
            className="staff"
            role="img"
            aria-label={song ? song.split("").join(" ") : "No notes recorded"}
          >
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                style={{
                  top: song[i] ? ("LRYXA".indexOf(song[i]) - 2) * 10 : 0,
                }}
              >
                {song[i] || "·"}
              </span>
            ))}
          </div>
        </section>
      </div>
      <Exhibit title="Pre-Temple Chapters">
        <div className="case-grid chapters">
          {SECTIONS.map((s) => {
            const { completed, total } = stats(
              children.filter((i) => i.filter === s.short),
              p,
            );
            return (
              <div className="case" key={s.short}>
                <h3>{s.id === "s7" ? "7. Beans & Bugs" : s.short}</h3>
                <Bar value={completed} total={total} />
              </div>
            );
          })}
        </div>
      </Exhibit>
      <Exhibit title="Great Fairy Visit Ledger" note={cost + " / 175R"}>
        <div className="case-grid">
          {[
            ...order,
            ...fairies.map((i) => i.id).filter((id) => !order.includes(id)),
          ].map((id, i) => (
            <div className="case" key={id}>
              <div className="index">
                {p[id]
                  ? ALL_FAIRY_FEES[i].visit +
                    " visit · " +
                    ALL_FAIRY_FEES[i].fee +
                    "R"
                  : "Unvisited"}
              </div>
              <h3>{fairies.find((f) => f.id === id)?.name}</h3>
            </div>
          ))}
        </div>
      </Exhibit>
      <Exhibit title="Magic Bean Soft-Soil Ledger" note="8 plots">
        <div className="case-grid plots">
          {plots.map((i) => (
            <div className="case" key={i.id}>
              <h3>{i.name}</h3>
              <p>{p[i.id] ? "✦ Bean planted" : "◇ Unplanted"}</p>
              <p>
                {p[i.id + ":bugs"] ? "✦ Bugs released" : "◇ No bugs released"}
              </p>
            </div>
          ))}
        </div>
      </Exhibit>
    </>
  );
}
