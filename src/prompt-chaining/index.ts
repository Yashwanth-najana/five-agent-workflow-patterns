
import "dotenv/config";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const groq = createOpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function promptChaining() {
  const userInput = "Explain AWS DevOps";

  console.log("\n===== PROMPT CHAINING STARTED =====");

  console.log("\nStep 1: Generating explanation...");

  const firstResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Explain the following topic in simple terms:
    ${userInput}`,
  });

  console.log("\nFirst LLM Output:");
  console.log(firstResponse.text);

  console.log("\nStep 2: Creating interview notes...");

  const secondResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Convert the following explanation into
    five important interview points.

    Explanation:
    ${firstResponse.text}`,
  });

  console.log("\nFinal LLM Output:");
  console.log(secondResponse.text);

  console.log("\n===== PROMPT CHAINING COMPLETED =====");
}

promptChaining().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});