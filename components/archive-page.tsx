import { ReadingPage } from "./colophon";
import { connection } from "next/server";
import { getSession } from "@/lib/dal";
import { readArchive } from "@/lib/games/store";
import { Studio } from "./studio";
export async function ArchivePage(props: {
  slug?: string;
  tab?: string;
  find?: string;
}) {
  await connection();
  const [session, initial] = await Promise.all([getSession(), readArchive()]);
  return (
    <ReadingPage>
      <Studio
        {...props}
        initial={initial}
        owner={session?.user.role === "owner"}
      />
    </ReadingPage>
  );
}
