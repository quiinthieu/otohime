import { ReadingPage } from "./colophon";
import { connection } from "next/server";
import { getSession } from "@/lib/dal";
import { isOwnerSession } from "@/lib/owner";
import { readOwnerArchive, readPublicArchive } from "@/lib/games/store";
import { Studio } from "./studio";
export async function ArchivePage(props: {
  slug?: string;
  tab?: string;
  find?: string;
}) {
  await connection();
  const owner = isOwnerSession(await getSession());
  const { archive: initial } = await (owner
    ? readOwnerArchive()
    : readPublicArchive());
  return (
    <ReadingPage>
      <Studio {...props} initial={initial} owner={owner} />
    </ReadingPage>
  );
}
