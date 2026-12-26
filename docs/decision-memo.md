# Module 1 Assessment: Agent vs Workflow Decision Memo

**Project:** AI-Powered DevOps Incident Triage Assistant  
**Domain:** Cloud Infrastructure and DevOps

## 1. Problem Description

Companies running applications on AWS frequently experience infrastructure and application issues, such as EC2 instance failures, high CPU utilization, deployment failures, service downtime, and Kubernetes pod errors.

DevOps engineers often spend considerable time analyzing alerts, checking logs, identifying root causes, and deciding how to resolve incidents. This delays incident resolution and can affect application availability and business operations.

The company needs an intelligent system to reduce manual investigation and help engineers resolve incidents faster.

## 2. Recommended Solution

**Recommendation: AI Agent**

I recommend building a bounded AI-powered DevOps Incident Triage Agent.

Unlike a traditional workflow that follows predefined steps, an AI Agent can analyze different incident descriptions, identify relevant information, delegate investigation tasks, and generate context-aware recommendations.

The agent will analyze incident details, investigate possible causes, suggest solutions, and prepare a final incident report. Production changes will require approval from a DevOps engineer.

## 3. Justification

| Factor | Justification |
|---|---|
| Complexity | Incidents vary, and identifying root causes requires contextual analysis. |
| Cost | AI API usage introduces costs, but automation can reduce manual investigation effort. |
| Reliability | An evaluator checks the generated analysis before presenting recommendations. |
| Latency | Multiple investigation tasks can run in parallel to reduce response time. |
| Scalability | The system can handle multiple incident investigations concurrently. |
| Operational Risk | Incorrect recommendations could affect infrastructure, so human approval is required before production changes. |

## 4. Architecture Pattern

**Selected pattern: Orchestrator-Worker**

The Orchestrator-Worker pattern is suitable because incident investigation involves multiple smaller tasks.

- **Orchestrator:** Understands the incident and divides it into investigation tasks.
- **Worker 1:** Analyzes application and infrastructure logs.
- **Worker 2:** Identifies possible root causes.
- **Worker 3:** Suggests troubleshooting and resolution steps.
- **Final synthesis:** Combines worker results into a structured incident report.

This approach makes the investigation more organized and allows independent tasks to execute in parallel.

## 5. Evaluator-Optimizer Feedback Loop

An Evaluator-Optimizer loop will improve the quality of the final incident report.

1. The agent generates an initial incident analysis.
2. The evaluator checks accuracy, clarity, completeness, and technical relevance.
3. If the result does not meet the quality requirements, the evaluator provides feedback.
4. The optimizer improves the analysis using that feedback.
5. The process repeats until the answer passes evaluation or reaches the maximum retry limit.

Only an approved, quality-checked report is presented as the final recommendation. A human engineer reviews and approves any production-level action.

## Conclusion

An AI Agent is more suitable than a fully predefined workflow for DevOps incident triage because incidents are unpredictable and require flexible investigation. Combining the Orchestrator-Worker and Evaluator-Optimizer patterns can improve investigation efficiency and output quality while human approval helps control operational risk.
