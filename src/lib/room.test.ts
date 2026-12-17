import { test } from "node:test";
import assert from "node:assert/strict";
import {
  drawingYears,
  joinWithAnd,
  monthAndYear,
  shortTitle,
  splitTitle,
} from "./room.ts";

test("joinWithAnd reads like a sentence", () => {
  assert.equal(joinWithAnd([]), "");
  assert.equal(joinWithAnd([2024]), "2024");
  assert.equal(joinWithAnd([2024, 2025]), "2024 and 2025");
  assert.equal(joinWithAnd([2024, 2025, 2026]), "2024, 2025 and 2026");
});

test("drawingYears sorts, dedupes, and skips undated work", () => {
  assert.deepEqual(
    drawingYears([{ year: 2025 }, { year: null }, { year: 2024 }, { year: 2025 }]),
    [2024, 2025]
  );
});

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
