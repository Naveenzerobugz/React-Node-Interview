import test from "node:test";
import assert from "node:assert/strict";
import { findJobs, assessJob, reviewShortlist } from "./jobs.js";

test("search filters by city and primary skill, case insensitive", () => {
  assert.deepEqual(findJobs("chennai", "react").map((job) => job.id), ["J101"]);
  assert.deepEqual(findJobs("Bangalore", "React").map((job) => job.id), ["J102"]);
});

test("matching rejects unknown, Java-primary and wrong-location roles", () => {
  assert.equal(assessJob("J101").eligible, true);
  assert.equal(assessJob("J101").score, 100);
  for (const id of ["J103", "J104", "not-found"]) {
    assert.equal(assessJob(id).eligible, false);
  }
});

test("review accepts correct shortlist", () => {
  const result = reviewShortlist(["J101", "J102"]);
  assert.equal(result.passed, true);
  assert.deepEqual(result.approved.map((item) => item.id), ["J101", "J102"]);
});

test("review rejects invalid, duplicate and empty lists", () => {
  for (const ids of [["J103"], ["J104"], ["not-found"], ["J101", "J101"], []]) {
    assert.equal(reviewShortlist(ids).passed, false);
  }
});
