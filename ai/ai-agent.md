# 2. AI Agent

## Simple definition

**AI Agent-na enna?** User goal understand panni, available tools-la correct tool choose panni, action execute panni, result-a observe panni, next action or final response decide pannura system.

```mermaid
flowchart TD
    U[User goal: find React jobs] --> A[Agent: model plus instructions]
    A --> D{Tool needed?}
    D -->|Yes| T[Execute selected tool]
    T --> R[Tool observation]
    R --> A
    D -->|No| F[Final response]
```

## Example: job search assistant

User: "Find senior React roles in Chennai and check the match."

- search_jobs — mock database-la city, primary skill filter pannum.
- assess_job — known job ID-ku fictional candidate skills match pannum.

Both tools read-only. Actual Naukri website call illa; actual job apply illa.

[Agent code](ai-agent.js) · [Tools code](job-tools.js) · [Mock data and business logic](jobs.js)

```sh
npm run ai-agent
npm run ai-agent -- "Find React jobs in Bangalore and check match"
```

## Step by step

1. **tool()** — normal JS function-a LangChain tool-a register pannrom. Function actual execution pannum.
2. **name + description** — LLM-ku tool action enna, eppo use pannanum-nu sollum metadata.
3. **Zod schema** — model tool call-la anuppura arguments correct types-la irukka check pannum. Schema authorization-ku substitute illa.
4. **createAgent()** — model, tools and systemPrompt combine panni agent build pannrom.
5. **agent.invoke()** — user message goal-a send pannrom.
6. **Tool calling** — LLM tool name and arguments propose pannum; framework registered function-a actual execute pannum.
7. **Observation** — tool result model-ku thirumba pogum. Additional data venumna another tool call; illana final response.
8. **Stop** — recursionLimit graph steps cap pannum. Final answer and selected tool calls console-la inspect pannalaam.

```js
const agent = createAgent({
  model,
  tools: [searchJobsTool, assessJobTool],
  systemPrompt: "Use tools for job data; never invent jobs.",
});
const result = await agent.invoke(
  { messages: [{ role: "user", content: "Find React jobs in Chennai" }] },
  { recursionLimit: 15 }
);
```

Actual reusable model instance and tool definitions source code-la irukku.

### Illustrative trace

```text
LLM -> search_jobs({ location: "Chennai", primary: "React" })
Tool -> J101, Senior React Developer
LLM -> assess_job({ id: "J101" })
Tool -> eligible: true; score: 100
LLM -> J101 matches the fictional candidate's skills.
```

Exact tool selection/model wording vary aagum.

## Interview answers

**Q: AI Agent different from Gen AI?**

A: Gen AI generates content. An agent combines a model with tools and an execution loop to perform goal-driven tasks.

**Q: How does tool calling work?**

A: LLM proposes structured tool calls; application validates the arguments, executes authorized functions, passes results back to the model and continues or finishes.

**Q: Agent memory?**

A: run state-la current messages and tool results retain aagum. Cross-session memory-ku checkpointer or persistent database/store configure pannanum. Indha demo-la persistent memory illa.

**Q: What if the model selects wrong tool?**

A: Tool descriptions improve pannu; schema validation, authorization, allowlist, timeout, loop limits, output verification, and approval add pannu. Tool execution actual backend control-la irukkanum.

[Back to AI overview](README.md)
