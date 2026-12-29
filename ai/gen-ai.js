import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { getModel, runDemo } from "./model.js";

await runDemo(async () => {
  const model = getModel();

  // System message = role/rules; human message = user's request.
  const prompt = ChatPromptTemplate.fromMessages([
    ["system", "You are a senior developer. Explain concepts briefly in Tanglish with a JavaScript example."],
    ["human", "Explain {topic} for a React interview."],
  ]);

  // LCEL: prompt -> LLM -> plain text. Inga tools/agent loop illa.
  const chain = prompt.pipe(model).pipe(new StringOutputParser());

  const topic = process.argv.slice(2).join(" ") || "React useMemo";
  const answer = await chain.invoke({ topic });
  console.log(answer);
});
