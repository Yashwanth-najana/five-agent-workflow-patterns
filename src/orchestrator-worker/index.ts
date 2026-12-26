
import "dotenv/config";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const groq = createOpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function orchestratorWorker() {
  const mainTask = "Create a beginner-friendly AWS DevOps learning plan";

  console.log("\n===== ORCHESTRATOR-WORKER STARTED =====");
  console.log("\nMain Task:", mainTask);

  // STEP 1: Orchestrator divides the main task
  console.log("\nStep 1: Orchestrator is dividing the task...");

  const planResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Divide this main task into exactly three smaller tasks.
    Return only three tasks, one per line, without numbering.

    Main task: ${mainTask}`,
  });

  const tasks = planResponse.text
    .split("\n")
    .map((task) => task.replace(/^\s*[-*\d.)]+\s*/, "").trim())
    .filter(Boolean);

  console.log("\nTasks created:");
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });

  // STEP 2: Workers execute tasks independently
  console.log("\nStep 2: Workers are executing tasks...");

  const workerResults = await Promise.all(
    tasks.map(async (task, index) => {
      const response = await generateText({
        model: groq.chat("openai/gpt-oss-20b"),
        prompt: `Complete this task with practical details:
        ${task}`,
      });

      console.log(`\nWorker ${index + 1} completed.`);
      return `Worker ${index + 1}: ${response.text}`;
    })
  );

  // STEP 3: Orchestrator combines the results
  console.log("\nStep 3: Combining worker results...");

  const finalResponse = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Combine these worker results into one clear,
    organized AWS DevOps learning plan.

    ${workerResults.join("\n\n")}`,
  });

  console.log("\n===== FINAL LEARNING PLAN =====");
  console.log(finalResponse.text);

  console.log("\n===== ORCHESTRATOR-WORKER COMPLETED =====");
}

orchestratorWorker().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});