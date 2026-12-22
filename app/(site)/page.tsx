import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { rooms } from "@/content/sections";
import { Colophon } from "@/components/colophon";
import { HomeThread } from "./home-thread";

export const metadata = { title: "Otohime Observatory · One Thread Atelier" };

const motifs = [
  <g key="wave">
    <path
      strokeDasharray="3 5"
      stroke="var(--thread)"
      d="M9 109Q52 69 96 91T201 79"
    />
    <path d="M6 87C36 52 71 49 102 68S168 88 197 49" />
    <circle cx="102" cy="68" r="4" fill="currentColor" />
    <circle cx="197" cy="49" r="3" fill="var(--gold)" />
  </g>,
  <g key="orrery">
    <circle
      cx="105"
      cy="80"
      r="56"
      strokeDasharray="2 5"
      stroke="var(--thread)"
    />
    <ellipse cx="109" cy="58" rx="69" ry="23" transform="rotate(-19 109 58)" />
    <circle cx="105" cy="80" r="7" stroke="var(--plum)" fill="var(--paper)" />
    <circle cx="159" cy="63" r="3" fill="currentColor" />
    <circle cx="51" cy="100" r="3" fill="var(--gold)" />
  </g>,
  <g key="folio" stroke="var(--thread)">
    <path d="M104 36H38V124H170V36H104V124" />
    <path d="M104 36V124" stroke="currentColor" />
    <path d="M51 59h39m-39 14h33m-33 14h37m30-28h39m-39 14h32m-32 14h36" />
  </g>,
  <g key="compass">
    <circle
      cx="105"
      cy="80"
      r="40"
      stroke="var(--thread)"
      strokeDasharray="2 4"
    />
    <path d="M105 33L115 70L152 80L115 90L105 127L95 90L58 80L95 70Z" />
    <circle cx="105" cy="80" r="3" fill="var(--gold)" />
  </g>,
];

function Room({ index }: { index: number }) {
  const { href, label, heading, description } = rooms[index];
  return (
    <section className="room" data-reveal="">
      <Link href={href}>
        <span className="roman">{["I", "II", "III", "IV"][index]}.</span>
        <span className="index">
          Room 0{index + 1} · {label}
        </span>
        <h2>{heading}</h2>
        <p>{description}</p>
        <span className="index enter">Enter {href} ↗</span>
      </Link>
      <svg
        viewBox="0 0 210 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        {motifs[index]}
      </svg>
    </section>
  );
}

export default function Home() {
  return (
    <HomeThread>
      <section className="opening">
        <span className="star" aria-hidden="true">
          ✦
        </span>
        <div className="portrait">
          <span className="index">N° 00 · Pastel Study</span>
          {["light", "dark"].map((mode) => (
            <Image
              key={mode}
              className={"portrait-" + mode}
              src={"/portrait-atelier-" + mode + ".webp"}
              width={864}
              height={1152}
              unoptimized
              loading="eager"
              alt="Portrait of Otohime beneath a gold orbit"
            />
          ))}
        </div>
        <div className="introduction">
          <span className="index">One Thread · Unbroken Observatory</span>
          <h1>
            Otohime <em>Systems, Craft &amp; Worlds</em>
          </h1>
          <p>
            Staff Data Platform Architect and Systems Engineer designing calm,
            high-throughput data infrastructure by day and tactile software
            curiosities by night.
          </p>
          <a className="index" href="#rooms">
            Scroll along the thread · Four rooms &amp; seasonal notes ↓
          </a>
        </div>
      </section>
      <div id="rooms">
        <Room index={0} />
        <Room index={1} />
      </div>
      <section id="about">
        <div>
          <div data-reveal="">
            <span className="index">Interlude · About the craft</span>
            <h2>
              Systems that stay quiet under load, paired with software made to be{" "}
              <em>held and explored.</em>
            </h2>
          </div>
          <p data-reveal="">
            Eight years of petabyte lakehouses, sub-second streaming engines,
            and deterministic pipelines — balanced by tactile personal software
            with clear boundaries and zero noise.
          </p>
          <div className="metrics index">
            <span data-reveal="">
              <b>8+ yrs</b>Distributed Systems
            </span>
            <span data-reveal="">
              <b>10B+</b>Daily Events
            </span>
            <span data-reveal="">
              <b>{site.projectList.length}</b>Live Exhibits
            </span>
          </div>
        </div>
        <div>
          <h2 className="index" data-reveal="">
            Currently in Orbit · Seasonal
          </h2>
          {site.focus.map(({ label, verb, description }, i) => (
            <div className="orbit-row" key={label} data-reveal="">
              <span className="index">
                0{i + 1} · {label}
              </span>
              <h3>{verb}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
      <div>
        <Room index={2} />
        <Room index={3} />
      </div>
      <Colophon home />
    </HomeThread>
  );
}
