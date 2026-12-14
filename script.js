const evaluateBtn = document.getElementById("evaluateBtn");
const outputSection = document.getElementById("output");
const summaryText = document.getElementById("summaryText");
const copyBtn = document.getElementById("copyBtn");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const STORAGE_KEY = "telus_ai_evaluator_history";

function clampRating(value) {
  const num = Number(value);
  if (Number.isNaN(num) || num < 1) return 1;
  if (num > 5) return 5;
  return Math.round(num);
}

function getVerdict(average, accuracy) {
  if (accuracy <= 2) {
    return "FAIL — Factual / Hallucination Risk (Accuracy <= 2)";
  }
  if (average >= 4.3) {
    return "PASS — High Quality Response";
  }
  if (average >= 3.0) {
    return "ACCEPTABLE — Minor Improvements Needed";
  }
  return "FAIL — Below Quality Threshold";
}

function loadHistory() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveHistory(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function renderHistory() {
  const items = loadHistory();
  historyList.innerHTML = "";

  if (items.length === 0) {
    historyList.innerHTML = `<li class="history-item">No saved evaluations yet.</li>`;
    return;
  }

  items.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "history-item";
    li.innerHTML = `
      <div class="history-meta">${entry.timestamp} — ${entry.average}/5.00</div>
      <pre class="history-preview">${entry.report}</pre>
    `;
    historyList.appendChild(li);
  });
}

evaluateBtn.addEventListener("click", () => {
  const prompt = document.getElementById("prompt").value.trim();
  const response = document.getElementById("response").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!prompt || !response) {
    alert("Please enter both a User Prompt and an AI Response before evaluating.");
    return;
  }

  const accuracy = clampRating(document.getElementById("accuracy").value);
  const instructions = clampRating(document.getElementById("instructions").value);
  const helpfulness = clampRating(document.getElementById("helpfulness").value);

  // Sync clamped values back to the inputs
  document.getElementById("accuracy").value = accuracy;
  document.getElementById("instructions").value = instructions;
  document.getElementById("helpfulness").value = helpfulness;

  const average = ((accuracy + instructions + helpfulness) / 3).toFixed(2);
  const verdict = getVerdict(Number(average), accuracy);
  const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

  const report = [
    `EVALUATION REPORT (${timestamp})`,
    `--------------------------------------------------`,
    `Verdict:               ${verdict}`,
    `Overall Score:         ${average} / 5.00`,
    `  - Accuracy:          ${accuracy} / 5`,
    `  - Instruction Fol.:  ${instructions} / 5`,
    `  - Helpfulness:       ${helpfulness} / 5`,
    ``,
    `Prompt Preview:        ${prompt.slice(0, 80)}${prompt.length > 80 ? "..." : ""}`,
    `Response Length:       ${response.length} chars`,
    `Rater Notes:           ${notes || "None provided."}`
  ].join("\n");

  summaryText.textContent = report;
  outputSection.hidden = false;

  const updatedHistory = [
    { timestamp, average, report },
    ...loadHistory()
  ].slice(0, 10);

  saveHistory(updatedHistory);
  renderHistory();
});

copyBtn.addEventListener("click", async () => {
  const reportText = summaryText.textContent;
  if (!reportText) return;

  await navigator.clipboard.writeText(reportText);
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy Report";
  }, 1500);
});

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderHistory();
});

renderHistory();