import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";

// Key server-side mattum irukkanum. React frontend-la expose panna koodathu.
export function getModel() {
  if (!process.env.OPENAI_API_KEY ||
      process.env.OPENAI_API_KEY === "your_openai_api_key_here") {
    throw new Error("Set OPENAI_API_KEY in ai/.env before running the demo.");
  }

  return new ChatOpenAI({
    model: process.env.OPENAI_CHAT_MODEL || "gpt-4o-mini",
    maxRetries: 2,
    timeout: 30000,
  });
}

// LangChain model output string-a irukkalam, content blocks-a irukkalam.
export function lastMessageText(result) {
  const content = result.messages.at(-1)?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");
  }
  return "";
}

// API failure vandha secret / full request log pannama error message mattum.
export async function runDemo(main) {
  try {
    await main();
  } catch (error) {
    console.error("Demo failed:", error.name, error.status ?? "");
    if (error.message?.startsWith("Set OPENAI_API_KEY")) {
      console.error(error.message);
    } else {
      console.error("Check model access, API billing, network, or tool loop limit.");
    }
    process.exitCode = 1;
  }
}
