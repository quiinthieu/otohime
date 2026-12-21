import Link from "next/link";
import { site } from "@/content/site";
import { rooms } from "@/content/sections";

const nodes = [
  [156, 84],
  [337, 106],
  [111, 212],
  [314, 249],
];

function Orrery() {
  return (
    <svg
      className="orrery-svg"
      viewBox="0 0 480 340"
      fill="none"
      role="group"
      aria-label="Explore the observatory"
    >
      <g aria-hidden="true">
        {[
          [44, 48],
          [402, 64],
          [62, 276],
          [364, 293],
          [122, 28],
          [314, 34],
          [209, 306],
          [422, 201],
          [29, 178],
          [172, 241],
          [282, 94],
          [84, 161],
        ].map(([x, y], i) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.6 : 1.1}
            fill={
              ["var(--ink)", "var(--gold)", "var(--accent)", "var(--indigo)"][
                i % 4
              ]
            }
            opacity=".6"
          />
        ))}
        <g stroke="var(--orbit)">
          <path d="M230 12V328 M34 170H426" strokeDasharray="2 5" />
          <circle cx="230" cy="170" r="56" stroke="var(--orbit-hi)" />
          <circle
            className="orbit"
            cx="230"
            cy="170"
            r="102"
            strokeDasharray="4 4"
          />
          <ellipse
            cx="230"
            cy="170"
            rx="154"
            ry="122"
            transform="rotate(-14 230 170)"
          />
          <path
            d="M156 84L230 170L337 106L314 249L111 212L156 84"
            stroke="var(--orbit-hi)"
            opacity=".55"
          />
        </g>
        <circle
          className="sun"
          cx="230"
          cy="170"
          r="24"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.6"
        />
        <text
          x="230"
          y="176"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="17"
        >
          乙
        </text>
      </g>
      {rooms.map(({ href, title }, i) => {
        const [x, y] = nodes[i];
        const left = x < 230;
        return (
          <a key={href} href={href} aria-label={title} className="planet">
            <g transform={`translate(${x} ${y})`}>
              <rect
                x={left ? -104 : -30}
                y="-31"
                width="134"
                height="62"
                rx="28"
                fill="transparent"
              />
              <circle
                className="halo"
                r="12"
                stroke="currentColor"
                fill="currentColor"
                fillOpacity=".16"
              />
              <circle r="4" fill="currentColor" />
              <text
                x={left ? -23 : 23}
                y="5"
                textAnchor={left ? "end" : "start"}
                fill="var(--ink)"
              >
                {title}
              </text>
            </g>
          </a>
        );
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="observatory home">
      <section className="cosmos-hero">
        <div>
          <div className="coord">✦ 35.6° N · Otohime Observatory</div>
          <h1 className="hero-title">
            Otohime — <span>Systems, Craft &amp; Worlds</span>
          </h1>
          <p className="hero-bio">
            Staff Data Platform Architect and Systems Engineer designing calm,
            high-throughput data infrastructure by day and tactile software
            curiosities by night.
          </p>
          <div className="cta-row">
            <Link className="btn-glow" href="/games">
              Explore Games Archive →
            </Link>
            <a className="btn-glass" href="#about">
              Read the story ↓
            </a>
          </div>
        </div>
        <Orrery />
      </section>

      <section id="about" tabIndex={-1}>
        <div>
          <div className="sm-title">✦ Chapter 01 · About</div>
          <h2>
            Systems that stay quiet under load, paired with software made to be{" "}
            <em>held and explored</em>.
          </h2>
        </div>
        <div className="story-body">
          <p>
            I have spent{" "}
            <strong>eight years building distributed data platforms</strong> —
            petabyte lakehouses, sub-second streaming engines, and deterministic
            pipelines that keep multi-billion-row workloads honest.
          </p>
          <p>
            The habits that make large infrastructure trustworthy are the same
            ones I care about in small personal software. I want clear contracts
            at the boundary, zero unnecessary motion, and interfaces that reward
            attention instead of fighting for it.
          </p>
          <p>
            This site is my observatory for both sides of that craft —
            engineering architecture, eleven hand-drawn interactive curiosities,
            short notes, and a living archive for long-form games.
          </p>
          <div className="story-meta mono">
            <span>
              <b>8+ yrs</b> Distributed Systems
            </span>
            <span>
              <b>10B+</b> Daily Events
            </span>
            <span>
              <b>{site.projectList.length}</b> Live Exhibits
            </span>
          </div>
        </div>
      </section>

      <section>
        <div className="sm-title">✦ Chapter 02 · Currently in Orbit</div>
        <div className="orbit-head">
          <h2>
            What holds my <em>attention right now</em>
          </h2>
          <span className="mono">Updated seasonally</span>
        </div>
        {site.focus.map(({ label, verb, description }, i) => (
          <div className="orbit-row" key={label}>
            <span className="mono">
              0{i + 1} · {label}
            </span>
            <h3>{verb}</h3>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="sm-title">
          ✦ Chapter 03 · Four Rooms of the Observatory
        </div>
        <h2>
          Choose where to <em>wander next</em>
        </h2>
        <div className="dest-grid rooms">
          {rooms.map(({ href, label, heading, description }, i) => (
            <Link className="dest-card" key={href} href={href}>
              <span className="dc-idx">
                0{i + 1} · {label}
              </span>
              <h3>{heading}</h3>
              <p>{description}</p>
              <span className="dc-foot">
                {href} <b>Enter room →</b>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="constellation-bar">
        <div>
          <h2 className="sm-title">✦ Elsewhere · Direct Channels</h2>
          <p>Quiet correspondence, music logs, and occasional dispatches.</p>
        </div>
        <div className="c-links">
          {site.lines.map(({ label, handle, href }) => (
            <a href={href} key={href}>
              {label} {handle} ↗
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
