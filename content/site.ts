import { resolveSketchesCollection } from "../lib/sketches.ts";

export const site = {
  tagline: "High-throughput data platforms, lakehouse systems, and tactile software",
  bio: [
    "I architect high-throughput data platforms, from petabyte lakehouses to real-time streaming engines.",
    "Eight years in distributed systems have taught me to value calm, precise tools. I bring that same care to tactile software and bespoke mechanical hardware.",
    "Away from work, I get lost in long-form games, patch analog synths, seek out rare geisha coffee lots and build quiet interactive curiosities.",
  ],
  focus: [
    {
      label: "Work",
      verb: "Architecting",
      description: "Sub-second streaming topologies, open Iceberg storage on S3, and contract-driven dbt models that let teams replay years of history in an afternoon.",
    },
    {
      label: "Craft",
      verb: "Tinkering",
      description: "Hand-drawn astronomical instruments, twelve-frame animation studies, bespoke mechanical keyboards, and quiet single-purpose tools on the web.",
    },
    {
      label: "Off-clock",
      verb: "Unwinding",
      description: "Long-form exploration worlds tracked in my personal Games Archive, analog synthesizer patches, and dialing in rare washed geisha coffee lots.",
    },
  ],
  lines: [
    { label: "Telegram", handle: "@otohime73", href: "https://t.me/otohime73", code: "TG", colour: "blue" },
    { label: "X", handle: "@otohime73", href: "https://x.com/otohime73", code: "X", colour: "yellow" },
    {
      label: "Spotify",
      handle: "otohime",
      href: "https://open.spotify.com/user/2rjk8knzs0fyfc7oovb2zezqw",
      code: "SP",
      colour: "mint",
    },
    { label: "Email", handle: "hello@otohime.dev", href: "mailto:hello@otohime.dev", code: "@", colour: "coral" },
  ],
  notes: [
    {
      slug: "backfills-are-a-feature",
      tags: ["data-engineering", "backfills", "idempotency"],
      date: "2026-10-12",
      title: "Backfills are a feature",
      paragraphs: [
        "When every partition overwrite is deterministic and bounded by an explicit contract, replaying history stops feeling like an incident response and starts behaving like a normal deploy.",
        "The quiet payoff is trust. Engineers iterate on definitions without fearing irreversible drift, and analysts know yesterday’s chart matches tomorrow’s recomputation down to the last decimal.",
      ],
      body: "Two years of events, replayed in an afternoon, because the jobs were idempotent from day one.",
    },
    {
      slug: "on-twos",
      tags: ["animation", "hand-drawn"],
      date: "2026-09-28",
      title: "On twos",
      body: "The figures here animate at twelve frames a second, like hand-drawn film. Smoother looked worse.",
    },
    {
      slug: "the-contract-caught-it",
      tags: ["data-engineering", "data-contracts"],
      date: "2026-09-03",
      title: "The contract caught it",
      body: "A data contract stopped a breaking change before anyone opened a dashboard. First time. Worth it.",
    },
  ],
  work: "I design data platforms that move billions of events a day. My work spans sub-second streaming, governance for petabyte lakehouses and execution engines that keep running through upgrades.",
  stack: [
    { what: "Warehouse", tools: "Snowflake, BigQuery", note: "petabyte lakehouse architecture and compute separation" },
    { what: "Streaming", tools: "Kafka", note: "sub-second event streams and real-time topology routing" },
    { what: "Transformation", tools: "dbt", note: "contract-driven SQL models with strict boundary invariants" },
    { what: "Storage", tools: "Iceberg on S3", note: "open table formats with zero-copy branch isolation and time travel" },
    { what: "Orchestration", tools: "Airflow", note: "deterministic distributed DAGs and calm, observable schedules" },
    { what: "Embedded OLAP", tools: "DuckDB", note: "in-process vectorized execution for sub-second analytical workloads" },
    { what: "Quality & Governance", tools: "tests, contracts, alerts", note: "strict schema enforcement before bad data fans out" },
  ],
  projects: "Independent tools, distributed systems experiments, and interactive tactile software built with unhurried craft.",
  // Add a project here and it shows up on /projects.
  projectList: [
    { title: "Shore", note: "A tactile focus timer that leaves smoothed sea glass along the tide line.", href: "/shore" },
    { title: "Capsule", note: "A mechanical gashapon cabinet with custom brass tokens and collectible keepsake cards.", href: "/capsule" },
    { title: "Orrery", note: "The celestial mechanics of our solar system, calculated in vector orbits and drawn by hand.", href: "/orrery" },
    { title: "Elements", note: "Interactive atomic lattice models for all 118 elements with subatomic physics telemetry.", href: "/elements" },
    { title: "Vinyl", note: "An analog turntable simulation featuring curated late-night jazz and electronic master pressings.", href: "/vinyl" },
    { title: "Rotor", note: "A hand-drawn cryptographic Enigma rotor simulation with real-time permutation stepping.", href: "/rotor" },
    { title: "Planisphere", note: "A real-time night-sky star wheel rendered from high-precision astronomical coordinates.", href: "/planisphere" },
    { title: "Barometer", note: "A precision brass meteorological instrument tracking atmospheric pressure and weather deltas.", href: "/barometer" },
    { title: "Gazette", note: "A curated digital broadsheet covering distributed systems, interactive engines, and physics.", href: "/articles" },
    { title: "Structures", note: "Eight foundational data structures and graph algorithms rendered as tactile, inspectable toys.", href: "/structures" },
    { title: "Design system", note: "A bespoke design token workbench balancing quiet luxury minimalism with cyber-aesthetic precision.", href: "/design-system" },
  ],
  sketches: resolveSketchesCollection().sketches,
  zine: {
    projects: ["Shore", "Orrery", "Rotor", "Planisphere"] as const,
    sketch: "Lake",
    issue: "No. 1 · Autumn 2026",
  },
};
