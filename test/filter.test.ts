import { describe, expect, it } from "vitest";
import { filterEntries, type SearchEntry } from "../src/util/filter";

type TestEntry = SearchEntry & {
  frontmatter: {
    draft: boolean;
    type: "article" | "note";
  };
};

const entries: Record<string, TestEntry> = {
  article: {
    slug: "article",
    title: "Published article",
    content: "This article covers search configuration.",
    tags: ["public"],
    frontmatter: { draft: false, type: "article" },
  },
  draft: {
    slug: "draft",
    title: "Draft article",
    content: "This draft covers search configuration.",
    tags: ["private"],
    frontmatter: { draft: true, type: "article" },
  },
  note: {
    slug: "note",
    title: "Published note",
    content: "A short note about the latest release.",
    tags: ["public"],
    frontmatter: { draft: false, type: "note" },
  },
};

describe("filterEntries", () => {
  it("filters entries by a specific string in their content", () => {
    expect(filterEntries(entries, (entry) => entry.content.includes("search"))).toEqual({
      article: entries.article,
      draft: entries.draft,
    });
  });

  it("filters entries by YAML front matter", () => {
    expect(
      filterEntries(entries, (entry) => {
        const frontmatter = entry.frontmatter as TestEntry["frontmatter"];
        return !frontmatter.draft && frontmatter.type === "article";
      }),
    ).toEqual({ article: entries.article });
  });

  it("preserves all entries when no filter is specified", () => {
    expect(filterEntries(entries)).toBe(entries);
  });
});
