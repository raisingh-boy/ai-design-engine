import yaml from 'js-yaml';

/**
 * Design DSL Generator
 * Translates a Design Strategy and Pattern Knowledge into a machine-readable DSL.
 */
export class DSLGenerator {
  constructor(knowledgeBase) {
    this.knowledgeBase = knowledgeBase;
  }

  /**
   * Synthesizes the DSL.
   */
  async generate(brief, strategy) {
    console.log(`[DSL] Generating Design Specification...`);

    const dsl = {
      version: "1.0",
      metadata: {
        targetAudience: brief.targetAudience,
        primaryGoal: brief.primaryGoal,
        emotionalIntent: brief.emotionalIntent
      },
      designPrinciples: {
        visualStyle: strategy.visualStyle,
        colorSystem: strategy.colorSystem,
        typography: strategy.typography
      },
      sections: this._instantiateSections(strategy.contentHierarchy),
      motionSystem: {
        globalIntent: brief.emotionalIntent.includes("Premium") ? "Cinematic" : "Professional",
        physics: "Natural"
      }
    };

    return dsl;
  }

  _instantiateSections(hierarchy) {
    return hierarchy.map((item, index) => {
      const pattern = this.knowledgeBase.getPattern(item.section, item.intent);
      return {
        id: `${item.section.toLowerCase()}-${index + 1}`,
        type: pattern.type,
        variant: pattern.variant,
        content: pattern.defaultContent, // In real world, would be populated by LLM
        motion: {
          intent: index === 0 ? "EpicReveal" : "FadeIn",
          trigger: "onVisible"
        }
      };
    });
  }

  toYaml(dsl) {
    return yaml.dump(dsl);
  }
}
