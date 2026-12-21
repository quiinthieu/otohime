import Link from "next/link";
import { site } from "@/content/site";
import { sections } from "@/content/sections";

const destinations = sections.slice(1);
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
      {destinations.map(({ href, title }, i) => {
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
    <main className="observatory">
      <section className="cosmos-hero">
        <div>
          <div className="coord">✦ 35.6° N · Otohime Observatory</div>
          <h1 className="hero-title">
            Otohime —<br />
            <span>Systems, Craft &amp; Worlds</span>
          </h1>
          <div className="hero-bio">
            <p>
              <strong>
                Staff Data Platform Architect &amp; Systems Engineer
              </strong>
            </p>
            {site.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="cta-row">
            <Link className="btn-glow" href="/games">
              Explore Games Archive →
            </Link>
            <Link className="btn-glass" href="/work">
              View Work
            </Link>
          </div>
        </div>
        <Orrery />
      </section>
      <h2 className="sm-title">✦ Destinations</h2>
      <div className="dest-grid">
        {destinations.map(({ href, title, note }, i) => (
          <Link className="dest-card" key={href} href={href}>
            <span className="dc-idx">
              0{i + 1} · {["Systems", "Exhibits", "Essays", "Archive"][i]}
            </span>
            <h3>{title}</h3>
            <p>{note}</p>
            <span className="dc-foot">
              {href} <b>Open →</b>
            </span>
          </Link>
        ))}
      </div>
      <footer className="constellation-bar">
        <h2 className="sm-title">✦ Elsewhere</h2>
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
