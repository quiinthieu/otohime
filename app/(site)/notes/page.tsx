import Link from "next/link";
import { site } from "@/content/site";
import { ReadingPage } from "@/components/colophon";

export const metadata = { title: "Field Notes · Otohime" };

export default function Notes() {
  const featured = site.notes.find((note) => note.paragraphs?.length);
  return (
    <ReadingPage>
      <main className="notes">
        <span className="index pigment">
          Room 03 · Essays &amp; Studio Dispatches
        </span>
        <h1>Field Notes</h1>
        <p className="intro">
          Short, unhurried essays on idempotent backfills, animating on twos,
          and catching breaking changes with data contracts.
        </p>
        <div className="knot">
          {site.notes.map((note) => (
            <Link
              className="note-row"
              href={"/notes/" + note.slug}
              key={note.slug}
            >
              <div className="mono">
                <time>{note.date}</time>
                {note.tags.join(" · ")}
              </div>
              <div>
                <h2>{note.title}</h2>
                <p>{note.body}</p>
              </div>
              <span className="mono">Read ↗</span>
            </Link>
          ))}
        </div>
        {featured && (
          <aside className="knot excerpt">
            <span className="index pigment">
              Reading view · {featured.date}
            </span>
            <h2>
              <Link href={"/notes/" + featured.slug}>{featured.title}</Link>
            </h2>
            <p>{featured.body}</p>
            {featured.paragraphs?.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </aside>
        )}
      </main>
    </ReadingPage>
  );
}
