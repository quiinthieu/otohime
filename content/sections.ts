export const sections = [
  { title: "Bio", href: "/", note: "Otohime · Observatory and contact links" },
  {
    title: "Work",
    href: "/work",
    note: "Data platform architecture, engineering principles and a seven-layer stack.",
  },
  {
    title: "Projects",
    href: "/projects",
    note: "Eleven tactile exhibits, interactive curiosities and special editions.",
  },
  {
    title: "Notes",
    href: "/notes",
    note: "Short essays on engineering, animation and the craft of building things.",
  },
  {
    title: "Games",
    href: "/games",
    note: "My personal playthrough checklists and collector’s archive.",
  },
];

export const editions = [
  {
    title: "Fold-a-Zine",
    href: "/zine",
    note: "Print an eight-page pocket edition of this site from a single sheet.",
  },
  {
    title: "Ryugu-jo",
    href: "/ryugu",
    note: "Dive below the surface and open a time capsule in the underwater palace.",
  },
];

export type SearchPage = {
  title: string;
  href: string;
  note: string;
  group: string;
};
