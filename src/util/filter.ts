export interface SearchEntry {
  slug: string;
  title: string;
  content: string;
  tags: string[];
  [key: string]: unknown;
}

export type SearchFilter = (entry: SearchEntry) => boolean;

export function filterEntries(
  entries: Record<string, SearchEntry>,
  filter?: SearchFilter,
): Record<string, SearchEntry> {
  if (!filter) return entries;
  return Object.fromEntries(
    Object.entries(entries).filter(([, entry]) => entry != null && filter(entry)),
  );
}
