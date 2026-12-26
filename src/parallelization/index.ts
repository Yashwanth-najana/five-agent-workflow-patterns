
import "dotenv/config";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const groq = createOpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function parallelization() {
  const topic = "AWS DevOps";

  console.log("\n===== PARALLELIZATION STARTED =====");
  console.log("\nTopic:", topic);

  console.log("\nRunning three LLM tasks simultaneously...");

  // Run all three LLM calls at the same time
  const [conceptResponse, toolsResponse, interviewResponse] =
    await Promise.all([
      generateText({
        model: groq.chat("openai/gpt-oss-20b"),
        prompt: `Explain ${topic} in simple terms.`,
      }),

      generateText({
        model: groq.chat("openai/gpt-oss-20b"),
        prompt: `List five important tools used in ${topic}.`,
      }),

      generateText({
        model: groq.chat("openai/gpt-oss-20b"),
        prompt: `Give five common interview questions about ${topic}.`,
      }),
    ]);

  console.log("\n===== TASK 1: CONCEPT =====");
  console.log(conceptResponse.text);

  console.log("\n===== TASK 2: TOOLS =====");
  console.log(toolsResponse.text);

  console.log("\n===== TASK 3: INTERVIEW QUESTIONS =====");
  console.log(interviewResponse.text);

  console.log("\n===== PARALLELIZATION COMPLETED =====");
}

parallelization().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});