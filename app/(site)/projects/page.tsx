import { ReadingPage } from "@/components/colophon";
import Link from "next/link";
import { site } from "@/content/site";
import { editions } from "@/content/sections";

export const metadata = { title: "Projects · Otohime" };

function Collection({
  title,
  special = false,
  items,
}: {
  title: string;
  special?: boolean;
  items: typeof site.projectList;
}) {
  return (
    <section className={special ? "special" : undefined}>
      <h2 className="index knot">{title}</h2>
      <div className="catalog">
        {items.map(({ title, href, note }, i) => (
          <Link href={href} prefetch={false} key={href}>
            <span className="mono">{href} ↗</span>
            <h3>
              {!special && String(i + 1).padStart(2, "0") + " · "}
              {title}
            </h3>
            <p>{note}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <ReadingPage>
      <main className="projects">
        <span className="index pigment">
          Room 02 · Eleven interactive exhibits
        </span>
        <h1>Projects &amp; Curiosities</h1>
        <p className="intro">{site.projects}</p>
        <Collection
          title="01 · Exhibition catalog (11 standalone instruments)"
          items={site.projectList}
        />
        <Collection special title="02 · Special editions" items={editions} />
      </main>
    </ReadingPage>
  );
}
