/**
 * Pattern Knowledge Base
 * Stores and retrieves semantic design patterns.
 */
export class KnowledgeBase {
  constructor() {
    this.patterns = {
      Hero: [
        {
          intent: "Value Proposition",
          type: "HERO_SECTION",
          variant: "SPLIT_VIEW",
          defaultContent: {
            title: "Future of AI Design",
            subtitle: "Autonomous design reasoning for the agentic era.",
            cta: "Get Started"
          }
        }
      ],
      Features: [
        {
          intent: "Capabilities",
          type: "FEATURE_GRID",
          variant: "BENTO",
          defaultContent: {
            title: "Powered by Intelligence",
            items: [
              { title: "Reasoning", description: "Design from first principles." },
              { title: "Memory", description: "Learns from every success." },
              { title: "Critic", description: "Self-correcting aesthetics." }
            ]
          }
        }
      ],
      SocialProof: [
        {
          intent: "Trust Building",
          type: "LOGO_CLOUD",
          variant: "MINIMAL",
          defaultContent: {
            title: "Trusted by Agents Globally",
            logos: ["OpenClaw", "Anthropic", "OpenAI"]
          }
        }
      ]
    };
  }

  getPattern(sectionName, intent) {
    const sectionPatterns = this.patterns[sectionName] || [];
    const match = sectionPatterns.find(p => p.intent === intent) || sectionPatterns[0];

    if (!match) {
      throw new Error(`No pattern found for section: ${sectionName}`);
    }

    return match;
  }
}
