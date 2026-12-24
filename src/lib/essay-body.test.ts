import { test } from "node:test";
import assert from "node:assert/strict";
import {
  blockHasAnchor,
  isQuotation,
  nextEssay,
  readingMinutes,
  splitSubtitle,
} from "./essay-body.ts";

const paragraphWithLink = {
  type: "paragraph",
  children: [
    { text: "before " },
    { type: "link", href: "#cite-1", children: [{ text: "distance" }] },
    { text: " after" },
  ],
};

const plainParagraph = {
  type: "paragraph",
  children: [{ text: "nothing special here" }],
};

test("blockHasAnchor finds a nested link matching the anchor id", () => {
  assert.equal(blockHasAnchor(paragraphWithLink, "cite-1"), true);
});

test("blockHasAnchor returns false for a non-matching anchor id", () => {
  assert.equal(blockHasAnchor(paragraphWithLink, "cite-2"), false);
});

test("blockHasAnchor returns false for a block with no links", () => {
  assert.equal(blockHasAnchor(plainParagraph, "cite-1"), false);
});

const paragraph = (text: string, italic?: boolean) => ({
  type: "paragraph",
  children: [{ text, italic }],
});
const divider = { type: "divider", children: [{ text: "" }] };

test("splitSubtitle lifts an italic line that sits above a divider", () => {
  const body = [paragraph("A subtitle", true), divider, paragraph("Start")];
  assert.deepEqual(splitSubtitle(body), {
    subtitle: "A subtitle",
    rest: [paragraph("Start")],
  });
});

test("splitSubtitle leaves other openings alone", () => {
  for (const body of [
    [paragraph("Plain"), divider, paragraph("Start")],
    [paragraph("Italic, no divider", true), paragraph("Start")],
    [],
  ]) {
    assert.deepEqual(splitSubtitle(body), { subtitle: null, rest: body });
  }
});

test("isQuotation tells a quotation from a pulled line", () => {
  const quote = (text: string) => ({
    type: "blockquote",
    children: [paragraph(text)],
  });
  assert.equal(isQuotation(quote("“Make it less mean.”")), true);
  assert.equal(isQuotation(quote("The pedagogy was never there.")), false);
  assert.equal(isQuotation(paragraph("He said “no.”")), false);
});

test("readingMinutes counts words across blocks", () => {
  const words = (n: number) => paragraph(Array(n).fill("word").join(" "));
  assert.equal(readingMinutes([words(230), words(230)]), 2);
  assert.equal(readingMinutes([words(3)]), 1);
});

test("nextEssay goes to the next older one, then back to the newest", () => {
  const essays = [
    { slug: "old", entry: { date: "2023-03-15" } },
    { slug: "new", entry: { date: "2026-07-11" } },
    { slug: "mid", entry: { date: "2026-06-17" } },
  ];
  assert.equal(nextEssay(essays, "new")?.slug, "mid");
  assert.equal(nextEssay(essays, "old")?.slug, "new");
  assert.equal(nextEssay(essays.slice(0, 1), "old"), null);
});
