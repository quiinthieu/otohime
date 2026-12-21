import { ReadingPage } from "@/components/colophon";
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
    <ReadingPage>
      <main>
        <span className="index pigment">
          Room 01 · Distributed Systems &amp; Data Platform
        </span>
        <h1>Work &amp; Data Stack</h1>
        <p className="intro">{site.work}</p>
        <h2 className="index knot">01 · Architecture principles</h2>
        <div className="principles">
          {principles.map(([title, body], i) => (
            <section key={title}>
              <span className="roman">{["I", "II", "III"][i]}.</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <h2 className="index knot">02 · Seven-layer data platform stack</h2>
        <ol className="layers">
          {site.stack.map(({ what, tools, note }, i) => (
            <li key={what}>
              <span className="mono">0{i + 1}</span>
              <h3>{what}</h3>
              <strong>{tools}</strong>
              <span>{note}</span>
            </li>
          ))}
        </ol>
        <Pipeline />
      </main>
    </ReadingPage>
  );
}
