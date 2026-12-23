import { cookies } from "next/headers";
import { connection } from "next/server";
import { getSession } from "@/lib/dal";
import { isOwnerSession } from "@/lib/owner";
import { readOwnerArchive, readPublicArchive } from "@/lib/games/store";
import { ReadingPage } from "./colophon";
import { OwnerEditor } from "./studio";
import { PreviewControl } from "./games/preview-control";
import { VisitorShowcase } from "./games/visitor-showcase";

export async function ArchivePage({
  preview,
  ...props
}: {
  slug?: string;
  tab?: string;
  find?: string;
  preview?: boolean;
}) {
  await connection();
  const owner = isOwnerSession(await getSession());
  const visitor =
    preview || (await cookies()).get("otohime_games_mode")?.value === "visitor";
  if (owner && !visitor) {
    const { archive } = await readOwnerArchive();
    return (
      <ReadingPage>
        <OwnerEditor {...props} initial={archive} />
      </ReadingPage>
    );
  }
  const data = await readPublicArchive();
  return (
    <>
      {owner && <PreviewControl returning />}
      <ReadingPage>
        <VisitorShowcase {...data} {...props} />
      </ReadingPage>
    </>
  );
}
