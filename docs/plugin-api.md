# OpenClaw Plugin Integration

The OpenClaw Design Engine is designed as an installable plugin for the OpenClaw ecosystem. It extends the capabilities of OpenClaw agents by giving them a professional "Design Skill."

## 1. Directory Structure
When installed as an OpenClaw plugin, the engine follows this structure:

```text
/plugins/openclaw-design-engine/
├── manifest.json          # Plugin metadata & skill definitions
├── src/
│   ├── intelligence/      # Reasoning engine
│   ├── dsl/               # DSL schemas & generators
│   ├── critic/            # Adversarial agents
│   ├── knowledge/         # Knowledge graph connectors
│   └── compilers/         # Framework-specific exporters (Next.js, etc.)
├── patterns/              # Local pattern library storage
└── docs/                  # API & integration docs
```

## 2. Skill Definitions (OpenClaw Agent Interface)
The plugin registers several skills that OpenClaw agents can use in their reasoning loops:

### `design_website`
-   **Description**: High-level command to generate a full website.
-   **Params**: `intent`, `brand_context`, `target_framework`.
-   **Returns**: `DesignBrief`, `LivePreviewURL`.

### `critique_ui`
-   **Description**: Analyzes a provided UI (via DSL or URL).
-   **Params**: `target_ui`, `perspective` (e.g., "accessibility", "conversion").
-   **Returns**: `CriticReport`.

### `refine_design`
-   **Description**: Updates an existing design based on conversational feedback.
-   **Params**: `original_dsl`, `user_feedback`.
-   **Returns**: `UpdatedDSL`.

## 3. API Contracts (MCP / Plugin API)

### Plugin Initialization
```typescript
interface PluginConfig {
  apiKey?: string;             // For cloud-based knowledge retrieval
  storagePath: string;         // Where to store local memory
  defaultFramework: string;    // e.g., "nextjs-tailwind"
  logLevel: "debug" | "info";
}
```

### Design DSL Object
```typescript
interface DesignDSL {
  version: string;
  metadata: {
    intent: string;
    audience: string;
  };
  principles: VisualPrinciples;
  sections: SectionDefinition[];
  motion: MotionConfig;
}
```

## 4. Hook System
The engine provides hooks for other OpenClaw plugins to tap into the design process:

-   `beforeDesignGeneration`: Allows SEO plugins to inject keyword strategies into the Design Brief.
-   `afterDesignValidation`: Allows Analytics plugins to automatically inject tracking scripts into the final code.
-   `onPatternExtraction`: Triggered when a new pattern is learned from the web.

## 5. Deployment as an OpenClaw Skill
To the end-user chatting with an OpenClaw agent, the integration looks like this:

**User**: "Hey, I need a high-converting landing page for my new AI-powered gardening app. Make it feel organic but modern."

**OpenClaw Agent**:
1.  Calls `design_engine.generate_brief({ intent: "organic modern gardening app" })`.
2.  Presents the Brief to the user.
3.  Calls `design_engine.generate_dsl(brief)`.
4.  Calls `design_engine.critique_ui(dsl)`.
5.  If Critic approves, calls `design_engine.compile(dsl, { framework: "nextjs" })`.
6.  Provides the user with a link to the generated site and the code.
