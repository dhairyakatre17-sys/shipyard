import * as fs from "node:fs";
const report = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
if (report.configSettings.formFactor !== "mobile") throw new Error("Expected a mobile report");
const score = Math.round(report.categories.performance.score * 100);
const metrics = Object.fromEntries(
  ["first-contentful-paint", "largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift", "speed-index"]
    .map((id) => [id, report.audits[id].displayValue])
);
const opportunities = Object.values(report.audits)
  .filter((audit) => audit.score === 0 && /insight$/.test(audit.id))
  .map((audit) => ({ title: audit.title, value: audit.displayValue || null }));
const summary = { url: process.argv[3], measuredAt: report.fetchTime, lighthouseVersion: report.lighthouseVersion, formFactor: "mobile", performanceScore: score, metrics, opportunities };
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/lighthouse-mobile-summary.json", JSON.stringify(summary, null, 2) + "\n");
let readme = fs.readFileSync("README.md", "utf8");
readme = readme.replace(/<!-- score -->.*?<!-- \/score -->/, "<!-- score -->" + score + "/100<!-- /score -->")
  .replace(/<!-- measured -->.*?<!-- \/measured -->/, "<!-- measured -->" + report.fetchTime + "<!-- /measured -->");
fs.writeFileSync("README.md", readme);
console.log("## Mobile Lighthouse\n\nPerformance **" + score + "/100** on " + report.fetchTime + "\n\n" + process.argv[3]);
if (score < 90) { console.error("Performance is below 90."); process.exitCode = 1; }
