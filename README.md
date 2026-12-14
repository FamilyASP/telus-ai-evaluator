#TELUS AI Response & Prompt Evaluator

A lightweight, client-side Quality Assurance (QA) workbench for rating AI outputs across accuracy, instruction following, and helpfulness.

**Live Demo.**
[https://familyasp.github.io/telus-ai-evaluator/](https://familyasp.github.io/telus-ai-evaluator/)

##Features
-**Structured Grading Rubric:**Score AI responses from '1' to '5' on Accuracy, Instruction Following, and Helpfulness.
-**Automatic Hallucination Guardrail:**
Flags any response with an Accuracy score of '2' or lower as a factual/hallucination risk regardless of overall average.
-**Timestamped Audit Report:**
Generates a clean, formatted evaluation summary ready for QA logs and review tickets.
-**One Click Copy:**Copy the generated report straight to your clipboard with visual confirmation.
-**Structured Grading Rubric:** Score AI responses from `1` to `5` on Accuracy, Instruction Following, and Helpfulness.
-**Automatic Hallucination Guardrail:** Flags any response with an Accuracy score of `2` or lower as a factual/hallucination risk regardless of overall average.
-**Timestamped Audit Report:** Generates a clean, formatted evaluation summary ready for QA logs and review tickets.
-**One-Click Copy:** Copy the generated report straight to your clipboard with visual confirmation.
-**Persistent Session History (`localstorage`):** Automatically saves up to 10 recent evaluations in the browser with a one-click clear option.


##How to Run Locally
1.Clone the repository:
```bash
 git clone
[https://github.com/FamilASP/telus-ai-evaluator.git](https://github.com/FamilyASP/telus-ai-evaluator.git)