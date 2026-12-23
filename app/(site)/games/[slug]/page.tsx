import { ArchivePage } from "@/components/archive-page";
import { gameFor } from "@/lib/games/registry";
import { notFound } from "next/navigation";
export default async function GamePage({
  params,
  searchParams,
}: PageProps<"/games/[slug]">) {
  const { slug } = await params;
  if (!gameFor(slug)) notFound();
  const { tab, find, preview } = await searchParams;
  return (
    <ArchivePage
      slug={slug}
      preview={preview === "visitor"}
      tab={typeof tab === "string" ? tab : undefined}
      find={typeof find === "string" ? find : undefined}
    />
  );
}
