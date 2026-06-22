# Design Domain-Specific Language (DSL)

The Design DSL is the central, framework-agnostic artifact of the OpenClaw Design Engine. It serves as the bridge between design reasoning and code implementation.

## 1. Core Philosophy
The DSL is designed to be **Semantic**, **Declarative**, and **Intent-Aware**. It does not specify "Margin: 20px," but rather "Spacing: Comfortable" within a defined context.

## 2. DSL Schema Structure (High-Level)

```yaml
version: "1.0"
metadata:
  project_id: "uuid"
  target_audience: "Executive Leadership"
  primary_goal: "Direct Conversion"
  emotional_intent: ["Authoritative", "Premium", "Calm"]

design_principles:
  visual_style: "Swiss Modern"
  color_system:
    base: "Slate"
    accent: "Indigo"
    vibe: "High Contrast"
  typography:
    heading_font: "Outfit"
    body_font: "Inter"
    scale_ratio: 1.25

layout_strategy:
  grid_system: "Bento"
  navigation_style: "Floating"
  content_hierarchy:
    - section: "Hero"
      priority: 1
      intent: "Value Proposition"
    - section: "Social Proof"
      priority: 2
      intent: "Trust Building"

sections:
  - id: "hero-1"
    type: "HERO_SECTION"
    variant: "SPLIT_VIEW"
    content:
      title: "Design the future of AI."
      subtitle: "The OS for generative intelligence."
      cta: "Join the Waitlist"
    motion:
      intent: "Cinematic"
      triggers: ["onMount"]
    interaction:
      onHover: "Subtle Lift"

motion_system:
  global_intent: "Fluid"
  physics: "Natural" # Spring-based
```

## 3. Key Components of the DSL

### A. Intent Module
Captures the *why* behind the design. This allows the Implementation Layer to make smart choices (e.g., using a serif font for "Traditional" vibes even if not explicitly defined).

### B. Structural Module
Defines the semantic hierarchy of the page. Instead of `<div>` tags, it uses `Section`, `Block`, and `Group` primitives with specific functional intents.

### C. Motion Module
Represents animations as high-level intentions.
- **Semantic Motion**: `Cinematic`, `Energetic`, `Playful`.
- **Technical Mapping**: These are later translated into specific `Framer Motion` or `GSAP` configurations.

### D. Interaction Module
Defines how the user interacts with elements.
- **States**: `Hover`, `Tap`, `Focus`, `ScrollProgress`.
- **Feedback**: `Visual`, `Haptic` (where applicable), `Audio`.

## 4. Why a Structured DSL?
1.  **Explainability**: An agent can explain *why* a specific layout was chosen by referencing the `metadata.primary_goal` and `design_principles`.
2.  **Editability**: Humans or agents can modify the DSL directly to change the "vibe" without touching code.
3.  **Portability**: The same DSL file can be compiled into a Next.js site, a Framer project, or a native mobile UI.
4.  **Adversarial Loop**: The **Design Critic** evaluates the DSL, not the code, allowing for faster iteration cycles.
