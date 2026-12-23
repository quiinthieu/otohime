import { ArchivePage } from "@/components/archive-page";
export const metadata = { title: "Games · Otohime" };
export default async function Games({ searchParams }: PageProps<"/games">) {
  return <ArchivePage preview={(await searchParams).preview === "visitor"} />;
}
