import { test } from "node:test";
import assert from "node:assert/strict";
import {
  monthAndYear,
  newestFirst,
  shortTitle,
  splitTitle,
} from "./room.ts";

test("monthAndYear keeps the month on the first of the month", () => {
  assert.equal(monthAndYear("2026-12-16"), "December 2026");
  assert.equal(monthAndYear("2027-01-01"), "January 2027");
});

test("shortTitle drops the subtitle", () => {
  assert.equal(
    shortTitle("The Full Loop: From Learning to Proof of Capability"),
    "The Full Loop"
  );
  assert.equal(shortTitle("Why AI Struggles to Teach"), "Why AI Struggles to Teach");
});

test("splitTitle keeps everything after the first colon", () => {
  assert.deepEqual(splitTitle("First Time at Bat: My Founder Story"), {
    title: "First Time at Bat",
    subtitle: "My Founder Story",
  });
  assert.deepEqual(splitTitle("One: Two: Three"), {
    title: "One",
    subtitle: "Two: Three",
  });
  assert.deepEqual(splitTitle("Why AI Struggles to Teach"), {
    title: "Why AI Struggles to Teach",
    subtitle: "",
  });
});

test("newestFirst sorts by year, keeps list order within a year, puts undated last", () => {
  const pieces = [
    { id: "a", year: 2024 },
    { id: "b", year: 2025 },
    { id: "c", year: null },
    { id: "d", year: 2021 },
    { id: "e", year: 2025 },
  ];
  assert.deepEqual(
    newestFirst(pieces).map((p) => p.id),
    ["b", "e", "a", "d", "c"]
  );
  assert.deepEqual(pieces.map((p) => p.id), ["a", "b", "c", "d", "e"]);
});
