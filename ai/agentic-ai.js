import { createAgent, tool } from "langchain";
import { z } from "zod";
import { getModel, lastMessageText, runDemo } from "./model.js";
import { searchJobsTool, assessJobTool } from "./job-tools.js";
import { reviewShortlist } from "./jobs.js";

await runDemo(async () => {
  const model = getModel();

  // Specialist agent 1: job search.
  const searchAgent = createAgent({
    model,
    tools: [searchJobsTool],
    systemPrompt: "Search fictional listings using the tool. Return matching IDs and details only. Never invent data.",
  });

  // Specialist agent 2: resume/skill matching.
  const matchingAgent = createAgent({
    model,
    tools: [assessJobTool],
    systemPrompt: "Use assess_job for each requested ID; report eligibility, skills and score. Never invent.",
  });

  // Supervisor-ku specialists-a tools maathiri expose pannrom.
  const delegateSearch = tool(
    async ({ task }) => lastMessageText(await searchAgent.invoke(
      { messages: [{ role: "user", content: task }] },
      { recursionLimit: 12 }
    )),
    {
      name: "delegate_search",
      description: "Delegate finding fictional jobs by location and primary skill to the search specialist.",
      schema: z.object({ task: z.string().min(1) }),
    }
  );

  const delegateMatching = tool(
    async ({ task }) => lastMessageText(await matchingAgent.invoke(
      { messages: [{ role: "user", content: task }] },
      { recursionLimit: 12 }
    )),
    {
      name: "delegate_matching",
      description: "Delegate checking known job IDs against the fictional candidate profile.",
      schema: z.object({ task: z.string().min(1) }),
    }
  );

  // Review result track pannrom; model claim mattum rely panna koodathu.
  let latestReview = null;
  const reviewTool = tool(
    ({ ids }) => {
      latestReview = reviewShortlist(ids);
      return JSON.stringify(latestReview);
    },
    {
      name: "review_shortlist",
      description: "Validate that shortlisted IDs are unique, known, React-primary and in Chennai/Bangalore.",
      schema: z.object({ ids: z.array(z.string()).min(1).max(4) }),
    }
  );

  const supervisor = createAgent({
    model,
    tools: [delegateSearch, delegateMatching, reviewTool],
    systemPrompt: [
      "You coordinate a fictional job search.",
      "Plan the work and choose which specialist to call.",
      "Search both Chennai and Bangalore for React-primary jobs.",
      "Delegate matching of candidate IDs, then call review_shortlist.",
      "If review fails, adjust the shortlist and review again.",
      "Stop after validation passes or if you cannot finish.",
      "Never submit actual applications. Explain the final shortlist in Tanglish.",
    ].join(" "),
  });

  const goal = "Find React-primary jobs in Chennai and Bangalore, match my sample skills and prepare a verified shortlist.";
  const result = await supervisor.invoke(
    { messages: [{ role: "user", content: goal }] },
    { recursionLimit: 22 }
  );

  for (const message of result.messages) {
    if (message.tool_calls?.length) {
      console.log("Supervisor calls:", message.tool_calls.map((call) => call.name));
    }
  }

  // Guardrail: no successful review-na result completed nu solla maatom.
  if (!latestReview?.passed) {
    console.log("Incomplete: no validated shortlist. No external action taken.");
    return;
  }

  console.log("Validated fictional jobs:", latestReview.approved.map(({ job, score }) => ({
    id: job.id, title: job.title, location: job.location, score,
  })));
  console.log("Supervisor commentary (model-generated):", lastMessageText(result));
  console.log("No actual applications were submitted.");
});
