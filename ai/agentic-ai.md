# 3. Agentic AI (Multi-agent orchestration example)

## Simple definition

Agentic AI-na goal achieve panna plan pannudhu, decisions edukkudhu, tools/agents use pannudhu, results observe/validate pannudhu, problem irundha replan pannudhu. Autonomy level application design and guardrails depend pannum.

AI agent oru component/pattern; agentic AI broader behavior/system. Strict industry-wide boundary illa. **Single agent can also be agentic.** Indha example multiple specialized agents use pannudhu because delegation demonstrate panna useful.

```mermaid
flowchart TD
    U[Goal: create verified React job shortlist] --> S[Supervisor agent]
    S -->|Delegate search| A[Search specialist]
    A --> T1[Search job tool]
    T1 --> A
    A -->|Results| S
    S -->|Delegate matching| B[Matching specialist]
    B --> T2[Assess job tool]
    T2 --> B
    B -->|Results| S
    S --> V[Deterministic shortlist review]
    V --> D{Valid?}
    D -->|No: fix shortlist| S
    D -->|Yes| O[Print validated fictional shortlist]
```

## Example use case

Goal: Find React-primary roles in Chennai and Bangalore, match fictional candidate skills and shortlist.

- **Supervisor:** task coordinate panni available specialists-a choose pannum.
- **Search specialist agent:** city and primary skill filters apply pannum.
- **Matching specialist agent:** job ID against profile check pannum.
- **Reviewer tool:** known ID, unique ID, role and location business rules enforce pannum.

No actual applications submit aagathu. Sensitive action tool add panna user approval + authorization mandatory design pattern-a consider pannanum.

[Source code](agentic-ai.js)

```sh
npm run agentic-ai
```

## Code step-by-step

1. **Shared model:** oru initialized ChatOpenAI instance-a multiple agents-ku pass pannrom. Separate specialist models use pannavum mudiyum.
2. **searchAgent:** createAgent + searchJobsTool. Search domain mattum.
3. **matchingAgent:** createAgent + assessJobTool. Skill matching domain mattum.
4. **delegateSearch and delegateMatching:** each tool callback specialist agent.invoke() call pannum. Supervisor-ku full specialist implementation theriyanum-nu avasiyam illa. Task send pannum and specialist final results return aagum.
5. **Supervisor:** createAgent with both delegate tools and review tool. Goal purinjuttu search, matching, review order decide pannum. Hard-coded series of three direct API calls illa; model tool calls select pannum.
6. **review_shortlist:** normal deterministic JS function. Duplicate IDs, invalid IDs, Java-primary jobs, outside Chennai/Bangalore reject aagum. Model-generated match claims-a vida dataset rules reliable.
7. **Feedback/replanning:** review fail-aana supervisor correction attempt pannalaam. Tool's failure result model-ku theriyum.
8. **Exit condition:** successful latest review irundha mattum code verified shortlist print pannum. Illana incomplete. Recursion limits supervisor and specialist runs-ku configured.
9. **Final output:** reviewed IDs from JS result print pannrom; commentary separate. User approval illaama email/application/purchase send panna code illa.

```js
const delegateSearch = tool(
  async ({ task }) => lastMessageText(await searchAgent.invoke({
    messages: [{ role: "user", content: task }],
  }, { recursionLimit: 12 })),
  {
    name: "delegate_search",
    description: "Delegate search to the specialist agent.",
    schema: z.object({ task: z.string() }),
  }
);
```

**Autonomy control:** model can choose wrong order or fail to complete. Prompt instruction alone is not an enforcement mechanism. Programmatic final validator is essential. Indha small demo review role/location eligibility enforce pannum; all possible matches found-aangala or an LLM-produced narrative correct-aangala prove pannaathu.

### Illustrative result

```text
Supervisor -> delegate_search
Supervisor -> delegate_matching
Supervisor -> review_shortlist
Validated fictional jobs:
J101 Senior React Developer, Chennai, 100
J102 Full Stack Developer, Bangalore, 100
No actual applications were submitted.
```

Trace model decision base panni change aagalam.

## Interview answers

**Q: What is Agentic AI?**

A: Agentic AI describes systems that plan and execute tasks toward a goal, observe feedback and adapt decisions, subject to defined constraints and human oversight.

**Q: AI Agent vs Agentic AI?**

A: An AI agent is a goal-driven component with a model, tools and execution loop. Agentic AI refers to autonomous, adaptive behavior across a system; it can use one agent or coordinate multiple agents.

**Q: How to prevent infinite loop?**

A: Define success and stop conditions, max iterations/recursion limit, timeouts, budget caps, and fallback on repeated failure.

**Q: LangChain vs LangGraph?**

A: LangChain model/tool/agent abstractions provide pannum. LangGraph explicit state, nodes, edges, conditional routing, checkpoints and controlled loops manage panna useful. LangChain createAgent internally graph runtime use pannum; custom graph separate-ah design pannalaam.

**Q: Guardrails?**

A: Validate inputs, constrain tool permissions, separate trusted instructions from untrusted content, review result in code, monitor calls and require approval for external high-impact actions.

[Back to AI overview](README.md)
