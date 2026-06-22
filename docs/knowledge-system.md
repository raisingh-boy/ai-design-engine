# Design Knowledge System

The Design Knowledge System is the "brain" of the OpenClaw Design Engine. It is responsible for acquiring, structuring, and validating the design principles that power the reasoning engine.

## 1. Acquisition Strategy
The system follows a tiered priority for data collection:

1.  **Direct Integration (High Fidelity)**:
    -   **Source**: Shadcn/ui, Magic UI, Aceternity UI, etc.
    -   **Extraction**: Structural components, theme variables, and interaction logic.
2.  **Structured Documentation**:
    -   **Source**: Apple HIG, Material Design, Nielsen UX principles, Refactoring UI.
    -   **Extraction**: Heuristic rules, accessibility standards, and spacing systems.
3.  **Pattern Libraries & Marketplaces**:
    -   **Source**: Framer templates, Lapa.ninja, SaaS landing pages.
    -   **Extraction**: Section-level patterns (Hero, Pricing, FAQ) and conversion flows.
4.  **Autonomous Web Observation**:
    -   **Source**: User-provided URLs or award-winning websites (Awwwards).
    -   **Extraction**: Principles extracted via vision-language models.

## 2. Technical Acquisition Pipeline
To convert raw websites into design knowledge, the engine uses a multi-stage pipeline:

1.  **Crawler**: Distributed headless browser fleet for capturing snapshots, DOM trees, and CSS.
2.  **Vision Analysis**: Multi-modal LLMs analyze the visual hierarchy, color harmony, and "vibe."
3.  **Pattern Extraction**: Deconstructs the layout into reusable semantic blocks (e.g., "bento grid," "sticky scroll").
4.  **Vectorization**: Embeds both the visual and structural features into a high-dimensional design space.
5.  **Ranking & Validation**: Assigns a Quality Score based on accessibility, performance, and aesthetic standards.

## 3. Design Knowledge Graph
Knowledge is stored in a graph database to preserve the relationships between abstract concepts and concrete implementations.

### Nodes:
-   **Contextual**: Audience (e.g., "SaaS Founders"), Goals (e.g., "Waitlist Signups"), Emotions (e.g., "Trust").
-   **Principled**: Spacing (e.g., "Compact"), Typography (e.g., "Serif-Modern"), Motion (e.g., "Playful").
-   **Structural**: Layouts (e.g., "Single Column"), Components (e.g., "Sticky Header").

### Edges (Relationships):
-   `Audience:SaaS` -> `Requires` -> `Emotion:Professionalism`
-   `Emotion:Professionalism` -> `Prefers` -> `Typography:Sans-Inter`
-   `Goal:Conversion` -> `Triggers` -> `Pattern:Urgency-Counter`
-   `Style:Minimal` -> `Restricts` -> `ColorPalette:Monochrome`

## 4. Structure & Quality Validation
Every piece of knowledge added to the graph must pass a validation gate:

-   **Semantic Integrity**: Does the pattern follow the Design DSL?
-   **Accessibility Check**: Does the pattern inherently violate WCAG 2.1 (e.g., low contrast)?
-   **Critic Score**: An automated "Critic" evaluates the extracted pattern's aesthetic "vibe" and consistency.
-   **Performance Impact**: Projected load times and DOM complexity.

## 5. Continuous Updating
The Knowledge System is not static.
-   **Trend Analysis**: Periodically re-scrapes top SaaS galleries to identify shifting design trends (e.g., "Glow effects" vs "Flat design").
-   **Decay System**: Older patterns that no longer perform well or are downvoted by the Critic lose weight in the retrieval system.
-   **Active Learning**: When a generated design succeeds (high human approval), the underlying patterns' weights are boosted in the Global Memory.
