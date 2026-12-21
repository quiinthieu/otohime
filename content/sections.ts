export const rooms = [
  {
    title: "Work",
    label: "Distributed Systems",
    heading: "Work & Data Stack",
    description: "Architecture principles, the seven-layer data platform stack, and an interactive streaming pipeline simulator.",
    href: "/work",
    note: "Data platform architecture, engineering principles and a seven-layer stack.",
  },
  {
    title: "Projects",
    label: "Hand-Drawn Curiosities",
    heading: "Projects & Exhibits",
    description: "Eleven standalone interactive instruments — from Shore and Orrery to Planisphere and Vinyl — plus Fold-a-Zine and Ryugu-jo.",
    href: "/projects",
    note: "Eleven tactile exhibits, interactive curiosities and special editions.",
  },
  {
    title: "Notes",
    label: "Essays & Dispatches",
    heading: "Field Notes",
    description: "Short, unhurried essays on idempotent backfills, animating on twos, and catching breaking changes with data contracts.",
    href: "/notes",
    note: "Short essays on engineering, animation and the craft of building things.",
  },
  {
    title: "Games",
    label: "Collector Archive",
    heading: "Games Archive",
    description: "My personal playthrough checklist hub and collector archive — each game housed in its own dedicated tracker room.",
    href: "/games",
    note: "My personal playthrough checklists and collector’s archive.",
  },
];

export const sections = [
  { title: "Bio", href: "/", note: "Otohime · Observatory and contact links" },
  ...rooms.map(({ title, href, note }) => ({ title, href, note })),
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
