// ─── Types ───────────────────────────────────────────────────────────────────

export interface LinkItem {
  label: string;
  /** Route path segment(s), e.g. "introduction" or "transactions/analytics" */
  path: string;
}

export interface SidebarSection {
  title: string;
  links: LinkItem[];
}

export interface FlatDoc {
  title: string;
  /** URL path relative to /docs/, e.g. "transactions/analytics" */
  path: string;
  /** Absolute key used by Vite's import.meta.glob, e.g. "/docs/transactions/analytics.md" */
  file: string;
}

// ─── Sidebar Structure ────────────────────────────────────────────────────────
// Add new top-level sections (Governance, DReps, etc.) here as you build them.

export const sidebarStructure: SidebarSection[] = [
  {
    title: "Introduction",
    links: [{ label: "Welcome", path: "introduction" }],
  },
  {
    title: "Transactions",
    links: [
      { label: "Overview", path: "transactions" },
      { label: "Discovery & Search", path: "transactions/searching" },
      { label: "Analytics Dashboard", path: "transactions/analytics" },
      { label: "Query Studio", path: "transactions/query-studio" },
    ],
  },
  // Future sections — uncomment & fill in when pages are ready:
  // {
  //   title: "Governance",
  //   links: [
  //     { label: "Overview", path: "governance" },
  //     { label: "Proposals", path: "governance/proposals" },
  //     { label: "DReps", path: "governance/dreps" },
  //   ],
  // },
];

// ─── Flat Ordered List ────────────────────────────────────────────────────────
// ORDER MATTERS — this drives the ← Previous / Next → navigation arrows.

export const flatDocs: FlatDoc[] = [
  {
    title: "Introduction",
    path: "introduction",
    file: "/docs/introduction.md",
  },
  {
    title: "Transactions Overview",
    path: "transactions",
    file: "/docs/transactions/index.md",
  },
  {
    title: "Discovery & Search",
    path: "transactions/searching",
    file: "/docs/transactions/searching.md",
  },
  {
    title: "Analytics Dashboard",
    path: "transactions/analytics",
    file: "/docs/transactions/analytics.md",
  },
  {
    title: "Query Studio",
    path: "transactions/query-studio",
    file: "/docs/transactions/query-studio.md",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns the FlatDoc entry for a given URL path segment, or undefined. */
export function getDocByPath(path: string): FlatDoc | undefined {
  return flatDocs.find((d) => d.path === path);
}

/** Returns {prev, next} neighbours for a given URL path segment. */
export function getAdjacentDocs(path: string): {
  prev: FlatDoc | null;
  next: FlatDoc | null;
} {
  const idx = flatDocs.findIndex((d) => d.path === path);
  return {
    prev: idx > 0 ? flatDocs[idx - 1] : null,
    next: idx < flatDocs.length - 1 ? flatDocs[idx + 1] : null,
  };
}

/** Legacy helper kept so NavigationButtons.tsx compiles without changes. */
export function getFlattenedDocs(): FlatDoc[] {
  return flatDocs;
}
