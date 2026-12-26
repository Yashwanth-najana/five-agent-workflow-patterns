
import "dotenv/config";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const groq = createOpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function routing() {
  const userInput = "Explain Docker and its benefits";

  console.log("\n===== ROUTING STARTED =====");
  console.log("\nUser Question:", userInput);

  // STEP 1: Router decides the category
  console.log("\nStep 1: Identifying the topic...");

  const routeResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Classify the following question into exactly one category:
    AWS, DOCKER, or KUBERNETES.

    Return only the category name.

    Question: ${userInput}`,
  });

  const category = routeResponse.text.trim().toUpperCase();

  console.log("\nSelected Route:", category);

  // STEP 2: Send question to the selected handler
  console.log("\nStep 2: Sending question to the selected handler...");

  let handlerPrompt = "";

  switch (category) {
    case "AWS":
      handlerPrompt = `Explain this AWS-related question in simple terms: ${userInput}`;
      break;

    case "DOCKER":
      handlerPrompt = `Explain this Docker-related question in simple terms: ${userInput}`;
      break;

    case "KUBERNETES":
      handlerPrompt = `Explain this Kubernetes-related question in simple terms: ${userInput}`;
      break;

    default:
      handlerPrompt = `Explain this DevOps question in simple terms: ${userInput}`;
  }

  // STEP 3: Generate the final answer
  const finalResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: handlerPrompt,
  });

  console.log("\nFinal Answer:");
  console.log(finalResponse.text);

  console.log("\n===== ROUTING COMPLETED =====");
}

routing().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});