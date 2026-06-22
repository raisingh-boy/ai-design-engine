import test from 'node:test';
import assert from 'node:assert';
import { DesignIntelligence } from '../src/intelligence/intelligence.js';

test('DesignIntelligence generates a valid brief', async (t) => {
  const intelligence = new DesignIntelligence();
  const brief = await intelligence.generateBrief("Build a site for developers");

  assert.strictEqual(brief.targetAudience, "Tech-savvy developers");
  assert.ok(brief.visualMetaphors.includes("Grid systems"));
});

test('DesignIntelligence generates a strategy', async (t) => {
  const intelligence = new DesignIntelligence();
  const brief = await intelligence.generateBrief("Premium site");
  const strategy = await intelligence.generateStrategy(brief);

  assert.strictEqual(strategy.visualStyle, "Swiss Modern");
  assert.strictEqual(strategy.layoutArchetype, "Bento Grid");
});
