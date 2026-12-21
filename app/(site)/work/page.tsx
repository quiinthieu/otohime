import { site } from "@/content/site";
import { Pipeline } from "@/components/pipeline";

export const metadata = { title: "Work · Otohime" };

const principles = [
  [
    "Idempotent by default",
    "I design jobs so a replay produces the same result. That makes a multi-terabyte backfill a routine operation.",
  ],
  [
    "Contracts at the boundary",
    "I check schemas, freshness and column invariants at ingestion, before bad data can reach a dashboard or financial model.",
  ],
  [
    "Calm operations",
    "I use deterministic workflows and traceable lineage so an engineer on call can follow a delay back to its source.",
  ],
];

export default function Work() {
  return (
    <main className="observatory">
      <h1 className="hero-title">Work</h1>
      <p className="intro">{site.work}</p>
      <h2 className="sm-title">✦ Engineering principles</h2>
      <div className="dest-grid exhibits">
        {principles.map(([title, body]) => (
          <section className="dest-card" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </section>
        ))}
      </div>
      <Pipeline />
      <h2 className="sm-title">✦ Seven layers of the platform</h2>
      <ol className="layers">
        {site.stack.map(({ what, tools, note }, i) => (
          <li key={what}>
            <span className="dc-idx">
              0{i + 1} · {what}
            </span>
            <strong>{tools}</strong>
            <span>{note}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
