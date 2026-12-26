
import "dotenv/config";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const groq = createOpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function evaluatorOptimizer() {
  const topic = "Explain AWS DevOps for a beginner";

  console.log("\n===== EVALUATOR-OPTIMIZER STARTED =====");

  // STEP 1: Generate the initial answer
  console.log("\nStep 1: Generating initial answer...");

  let currentAnswer = await generateText({
    model: groq.chat("openai/gpt-oss-20b"),
    prompt: `Write a simple explanation about: ${topic}`,
  }).then((response) => response.text);

  console.log("\nInitial Answer:");
  console.log(currentAnswer);

  // STEP 2: Evaluate and improve the answer
  const maxAttempts = 3;
  let accepted = false;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    console.log(`\nEvaluation Attempt ${attempt}...`);

    const evaluation = await generateText({
      model: groq.chat("openai/gpt-oss-20b"),
      prompt: `Evaluate this answer for accuracy, clarity,
      and completeness.

      Return exactly one of these:
      PASS
      IMPROVE

      Answer:
      ${currentAnswer}`,
    });

    const decision = evaluation.text.trim().toUpperCase();

    console.log("Evaluator Decision:", decision);

    if (decision.includes("PASS")) {
      accepted = true;
      console.log("\nAnswer accepted!");
      break;
    }

    console.log("\nOptimizer is improving the answer...");

    const improved = await generateText({
      model: groq.chat("openai/gpt-oss-20b"),
      prompt: `Improve this answer to make it more accurate,
      clear, and complete.

      Topic: ${topic}

      Current Answer:
      ${currentAnswer}`,
    });

    currentAnswer = improved.text;
  }

  // STEP 3: Display the final result
  console.log("\n===== FINAL ANSWER =====");
  console.log(currentAnswer);

  console.log("\nAccepted:", accepted);
  console.log("\n===== EVALUATOR-OPTIMIZER COMPLETED =====");
}

evaluatorOptimizer().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});