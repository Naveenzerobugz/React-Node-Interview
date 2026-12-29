import test from "node:test";
import assert from "node:assert/strict";
import { searchJobsTool, assessJobTool } from "./job-tools.js";

test("LangChain search tool invokes local function without a model API", async () => {
  const response = await searchJobsTool.invoke({ location: "Chennai", primary: "React" });
  assert.deepEqual(JSON.parse(response).map((job) => job.id), ["J101"]);
});

test("LangChain tool schema rejects invalid arguments", async () => {
  await assert.rejects(() => searchJobsTool.invoke({ location: 42, primary: "React" }));
  assert.equal(JSON.parse(await assessJobTool.invoke({ id: "J101" })).score, 100);
});
