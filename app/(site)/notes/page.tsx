import Link from "next/link";
import { site } from "@/content/site";

export const metadata = { title: "Notes · Otohime" };

export default function Notes() {
  return (
    <main className="observatory reading">
      <h1 className="hero-title">Notes</h1>
      <p className="intro">Small observations on engineering and craft.</p>
      {site.notes.map((note) => (
        <Link className="note-row" href={"/notes/" + note.slug} key={note.slug}>
          <time className="dc-idx">{note.date}</time>
          <h2>
            {note.title} <b>→</b>
          </h2>
          <p>{note.tags.join(" · ")}</p>
        </Link>
      ))}
    </main>
  );
}
