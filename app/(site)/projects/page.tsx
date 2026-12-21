import Link from "next/link";
import { site } from "@/content/site";
import { editions } from "@/content/sections";

export const metadata = { title: "Projects · Otohime" };

function Collection({
  title,
  items,
}: {
  title: string;
  items: typeof site.projectList;
}) {
  return (
    <section>
      <h2 className="sm-title">✦ {title}</h2>
      <div className="dest-grid exhibits">
        {items.map(({ title, href, note }, i) => (
          <Link href={href} prefetch={false} key={href} className="dest-card">
            <span className="dc-idx">
              {String(i + 1).padStart(2, "0")} · {href}
            </span>
            <h3>
              {title} <b>↗</b>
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
    <main className="observatory">
      <h1 className="hero-title">Projects</h1>
      <p className="intro">{site.projects}</p>
      <Collection title="Interactive exhibits" items={site.projectList} />
      <Collection title="Special editions" items={editions} />
    </main>
  );
}
