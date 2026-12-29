# AI Interview Preparation — LangChain.js (Tanglish)

Indha folder AI concepts-a interview-la easy-ah explain panna, and Node.js use panni practical-ah run panni paarka create pannirukkom. Examples ellame learning purpose; fictional data mattum.

## 1. Ithan da AI concepts!

| Concept | Simple Tanglish | Practical example | Guide & code |
|---|---|---|---|
| Generative AI | Prompt kudutha pudhu content generate pannum. | React concept explain pannuradhu | [Gen AI](gen-ai.md) · [Code](gen-ai.js) |
| AI Agent | Goal kudutha LLM tools choose panni task execute pannum. | Search jobs, skill match | [AI Agent](ai-agent.md) · [Code](ai-agent.js) |
| Agentic AI | Goal-ku plan, action, feedback, replan, validation use pannura autonomous behavior. | Search specialist + matching specialist + supervisor | [Agentic AI](agentic-ai.md) · [Code](agentic-ai.js) |
| RAG | External data retrieve panni LLM-ku context kuduthu answer generate pannum. | Company policy Q&A | [RAG](rag.md) · [Code](rag.js) |

```mermaid
flowchart TD
    U[User input]
    U --> G[Gen AI: prompt to LLM]
    U --> A[AI Agent: goal to LLM]
    U --> B[Agentic AI: plan and coordinate]
    U --> R[RAG: retrieve relevant knowledge]
    G --> O1[Generated content]
    A --> T[Tools]
    T --> A
    A --> O2[Task result]
    B --> W[Specialists and tools]
    W --> E[Evaluate]
    E -->|Retry if needed| B
    E --> O3[Validated goal result]
    R --> C[Question plus context to LLM]
    C --> O4[Grounded answer]
```

**Important:** Ivai mutually exclusive concepts illa. Oru agent RAG tool use pannalam. Oru Gen AI LLM agent-kulla reasoning and content generation-ku work pannalam. Agentic AI-ku multiple agents compulsory illa; single agent feedback loop-oda work pannalum agentic behavior varalaam.

## 2. Tech stack

- Node.js 22+ (ES modules, import/export).
- LangChain.js v1 — models, prompt templates, tools, agents, chains.
- OpenAI chat model and embedding API. Model name environment variable-la change pannalaam.
- Zod — tool arguments validate panna.
- MemoryVectorStore — RAG demo-ku in-memory vector store.

LangChain itself oru LLM illa. Adhu oru library/framework: prompts, model providers, tools, retrievers, agents ellathayum connect panna help pannum. LangGraph stateful loops / branching workflow execute panna useful; LangChain createAgent internally graph runtime use pannum.

## 3. Folder structure

```text
ai/
├── README.md
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── model.js
├── jobs.js
├── job-tools.js
├── gen-ai.js / gen-ai.md
├── ai-agent.js / ai-agent.md
├── agentic-ai.js / agentic-ai.md
├── rag.js / rag.md
├── company-policy.txt
├── jobs.test.js
└── tools.test.js
```

## 4. Setup — Windows or Linux/macOS

Clone repository if local-la illa:

```sh
git clone https://github.com/Naveenzerobugz/React-Node-Interview.git
cd React-Node-Interview/ai
node -v
npm install
```

Node version 22 or higher required. Existing repo root dependencies-a affect pannaama ai folder-ku own package.json irukku.

Copy env file:
- Windows PowerShell: `Copy-Item .env.example .env`
- Linux/macOS/Git Bash: `cp .env.example .env`

.env file open panni actual API key replace pannunga.

```dotenv
OPENAI_API_KEY=your_actual_key
OPENAI_CHAT_MODEL=gpt-4o-mini
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
```

OpenAI API key: https://platform.openai.com/api-keys

ChatGPT Plus subscription automatically API usage cover pannaathu; API account/model access and billing separately thevai. API calls cost varalaam. Default model availability account-ku depend aagum; supported tool-calling model name env-la set pannalaam. Key-a GitHub-la commit pannathinga, React VITE_ or NEXT_PUBLIC_ variables-la expose pannathinga.

## 5. Run one by one

```sh
npm run gen-ai
npm run gen-ai -- "JavaScript event loop"
npm run ai-agent
npm run ai-agent -- "Find React roles in Bangalore and check skill match"
npm run agentic-ai
npm run rag
npm run rag -- "How many days can I work remotely?"
npm run rag -- "What is the parking fee?"
```

Gen AI output exact-ah same irukka vendiya avasiyam illa. Agents model decide panra tool calls vary aagum. RAG first question policy-la answer irukku; parking fee question-ku supplied document-la answer illa, so abstain panna try pannum.

## 6. Verify locally (API key not needed)

```sh
npm run check
npm test
```

Tests cover the deterministic mock job search, matching, shortlist review, actual LangChain tool invocation and Zod input validation. Syntax checks full sample JS parse aagudha check pannum. Ivai live LLM/embedding output validate pannaathu; actual end-to-end demos-ku valid API key and network venum.

## 7. Production-la innum enna add pannanum?

- Tool allowlist, Zod validation, backend authorization, data ownership checks.
- Sensitive actions (email send, bookings, payments) before user approval.
- Retry with backoff, timeouts, loop limits, token/budget limit, monitoring and logs (without secrets).
- Prompt injection mitigation: retrieved content and tool response-a untrusted data-nu treat pannu; LLM prompt mattum security boundary illa.
- RAG: persistent vector database, access-control filter, document updates, retrieval evaluation and verified citations.
- Agent memory: session/conversation state and optional persistent checkpointer/store. Indha sample runs separate and ephemeral; long-term memory illa.

## 8. Interview quick questions

**Q: LLM vs LangChain?** LLM content/decisions generate pannum. LangChain app components-a orchestrate pannum.

**Q: Agent vs normal API?** Normal app predefined function invoke pannum; agent task context paathu available tool select panna LLM use pannum.

**Q: RAG vs fine-tuning?** RAG inference time-la external information retrieves; fine-tuning model weights adapt pannum. New policies update panna RAG often easier.

**Q: Guardrails enna?** Model output mattum nambama input/schema validation, permissions, tool constraints, sensitive action approval, bounded loops, output/evidence validation implement pannuvom.

## Official documentation

- [LangChain chat models](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [LangChain agents](https://docs.langchain.com/oss/javascript/langchain/agents)
- [LangChain tools](https://docs.langchain.com/oss/javascript/langchain/tools)
- [Memory vector store](https://docs.langchain.com/oss/javascript/integrations/vectorstores/memory)
- [Text splitters](https://reference.langchain.com/javascript/langchain-textsplitters)
