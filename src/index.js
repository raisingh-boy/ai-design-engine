import { DesignIntelligence } from './intelligence/intelligence.js';
import { DSLGenerator } from './dsl/generator.js';
import { KnowledgeBase } from './knowledge/knowledge.js';
import { DesignCritic } from './critic/critic.js';
import { NextJSCompiler } from './compilers/nextjs.js';

async function runDemo() {
  const intent = process.argv[2] || "Build a premium landing page for a developer tool to collect waitlist signups.";

  console.log("\n--- OPENCLAW DESIGN ENGINE PROTOTYPE ---\n");

  const intelligence = new DesignIntelligence();
  const knowledge = new KnowledgeBase();
  const dslGen = new DSLGenerator(knowledge);
  const critic = new DesignCritic();
  const compiler = new NextJSCompiler();

  // 1. Intelligence Phase
  const brief = await intelligence.generateBrief(intent);
  const strategy = await intelligence.generateStrategy(brief);

  console.log("✔ Design Brief & Strategy Generated");
  console.log(JSON.stringify(brief, null, 2));

  // 2. Synthesis Phase
  const dsl = await dslGen.generate(brief, strategy);
  console.log("✔ Design DSL Synthesized");

  // 3. Criticism Phase
  const report = await critic.evaluate(dsl);
  if (report.status === "Approved") {
    console.log(`✔ Design Approved (Score: ${report.score})`);
  } else {
    console.log(`✘ Design Rejected (Score: ${report.score})`);
    report.issues.forEach(i => console.log(`  - ${i}`));
  }

  // 4. Implementation Phase
  if (report.status === "Approved") {
    const code = await compiler.compile(dsl);
    console.log("✔ Next.js Code Manifested\n");

    console.log("--- GENERATED SOURCE PREVIEW ---");
    console.log(code.substring(0, 500) + "...");
    console.log("--------------------------------\n");
  }

  console.log("--- END OF DEMO ---\n");
}

runDemo().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
