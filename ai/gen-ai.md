# 1. Generative AI (Gen AI)

## Simple definition

**Gen AI-na enna?** Existing data-la irukkura patterns training-la learn panni, user prompt base panni pudhu content (text, code, image, audio) generate panra AI. Indha example text/code generation mattum.

LLM-na Large Language Model. GPT, Claude, Gemini mathiri models example. Namma code-la model train pannala; already trained model API use pannrom.

## Flow

```mermaid
flowchart TD
    A[Training data] --> B[Pretrained LLM]
    C[User topic] --> D[Prompt template]
    D --> B
    B --> E[AI message]
    E --> F[String output parser]
    F --> G[Generated explanation]
```

## Example

User: "Explain React useMemo for an interview."

Code: [index.js](gen-ai.js)

```sh
npm run gen-ai -- "React useMemo"
```

## Code step-by-step

1. **getModel()** — model.js-la ChatOpenAI initialize pannrom. .env-la key and model select pannrom. Idhu LLM endpoint interact panna use aagum.
2. **ChatPromptTemplate.fromMessages()** — system message AI-oda role/rules (Senior Developer, Tanglish) define pannum; human message user question provide pannum.
3. **{topic}** — dynamic placeholder. chain.invoke({ topic: "React useMemo" }) call panna actual topic substitute aagum.
4. **prompt.pipe(model)** — formatted prompt LLM-ku pass aagum. Model learned patterns base panni answer generate pannum.
5. **StringOutputParser** — model-oda message object-a plain text-a convert pannum.
6. **chain.invoke()** — full chain execution. await use pannrom because LLM API call asynchronous.
7. **console.log()** — generated output display pannum.

```js
const chain = prompt.pipe(model).pipe(new StringOutputParser());
const answer = await chain.invoke({ topic: "React useMemo" });
```

Indha pipe mechanism **LCEL (LangChain Expression Language)**. Just React component composition mathiri: oru step oda output next step oda input.

### Illustrative output (exact response change aagalam)

"React useMemo-na expensive calculation result-a cache pannura hook. Dependencies change aana mattum calculation thirumba nadakkum."

## Interview answers

**Q: What is Generative AI?**

A: Generative AI learns patterns from training data and produces new content in response to prompts. We can integrate pretrained models using LangChain.

**Q: Temperature enna?**

A: Model support panna temperature output randomness influence pannum. Low values more consistent output-ku help pannalam; deterministic or accurate guarantee illa. Some models temperature setting support pannaathu.

**Q: Is this an AI agent?**

A: Illa. Single prompt -> generation flow, tools or goal-driven action loop illa.

**Q: Limitation?**

A: Hallucination varalaam. External/current company data access guarantee illa. RAG or tools add pannalaam.

[Back to AI overview](README.md)
