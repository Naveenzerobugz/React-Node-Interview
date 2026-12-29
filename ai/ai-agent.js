import { createAgent } from "langchain";
import { getModel, lastMessageText, runDemo } from "./model.js";
import { searchJobsTool, assessJobTool } from "./job-tools.js";

await runDemo(async () => {
  const agent = createAgent({
    model: getModel(),
    tools: [searchJobsTool, assessJobTool],
    systemPrompt: [
      "You are a read-only job search assistant.",
      "Use tools for job data. Never invent jobs or claim to apply.",
      "Clearly say that all listings are fictional demo data.",
      "Keep the final answer short and mention job IDs.",
    ].join(" "),
  });

  const goal = process.argv.slice(2).join(" ") ||
    "Find senior React roles in Chennai and check the match for each.";
  // Agent itself selects tools; framework executes tool calls and returns observations.
  // recursionLimit caps graph steps to stop runaway tool loops.
  const result = await agent.invoke(
    { messages: [{ role: "user", content: goal }] },
    { recursionLimit: 15 }
  );

  // Tool output inspect panna interview demo-ku useful.
  for (const message of result.messages) {
    if (message.tool_calls?.length) {
      console.log("Tool calls:", message.tool_calls.map((call) => ({
        name: call.name, args: call.args,
      })));
    }
  }
  console.log("\nFinal answer:", lastMessageText(result));
});
