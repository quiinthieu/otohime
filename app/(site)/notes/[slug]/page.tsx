import { ReadingPage } from "@/components/colophon";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";

export const generateStaticParams = () =>
  site.notes.map(({ slug }) => ({ slug }));

async function getNote(params: PageProps<"/notes/[slug]">["params"]) {
  const { slug } = await params;
  return site.notes.find((n) => n.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote(params);
  return { title: note.title + " · Otohime", description: note.body };
}

export default async function Note({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote(params);
  return (
    <ReadingPage>
      <main className="notes">
        <Link className="index pigment" href="/notes">
          ← All notes
        </Link>
        <article className="knot">
          <h1 className="hero-title">{note.title}</h1>
          <time className="index">{note.date}</time>
          <p>{note.body}</p>
          {note.paragraphs?.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <small>{note.tags.join(" · ")}</small>
        </article>
      </main>
    </ReadingPage>
  );
}
