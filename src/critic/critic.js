/**
 * Design Critic System
 * Adversarial agent that evaluates the Design DSL.
 */
export class DesignCritic {
  /**
   * Evaluates a DSL and provides a report.
   */
  async evaluate(dsl) {
    console.log(`[Critic] Evaluating design hierarchy and accessibility...`);

    const issues = [];
    let score = 100;

    // Simulated heuristic checks
    if (dsl.sections.length < 3) {
      issues.push("Insufficient content depth for a high-converting page.");
      score -= 20;
    }

    if (dsl.designPrinciples.visualStyle === "Swiss Modern" && dsl.designPrinciples.colorSystem.vibe !== "High Contrast") {
      issues.push("Swiss Modern style usually requires higher contrast for optimal impact.");
      score -= 10;
    }

    const hasHero = dsl.sections.some(s => s.type === "HERO_SECTION");
    if (!hasHero) {
      issues.push("Missing Hero section; immediate value proposition is unclear.");
      score -= 30;
    }

    return {
      score,
      status: score >= 80 ? "Approved" : "Rejected",
      issues,
      recommendations: this._generateRecommendations(issues)
    };
  }

  _generateRecommendations(issues) {
    return issues.map(issue => `Fix: ${issue.replace("Missing", "Add a")}`);
  }
}
