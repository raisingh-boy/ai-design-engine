# Design Intelligence Layer

The Design Intelligence Layer is the reasoning engine of the OpenClaw Design Engine. It is responsible for making high-level design decisions before a single line of code or DSL is generated.

## 1. The Reasoning Workflow
The engine follows a strict multi-stage reasoning process to ensure that the design is grounded in strategy.

### Stage 1: User Intent Analysis
**Input**: Raw prompt or OpenClaw Agent instruction.
**Process**:
-   Extract target audience (e.g., "Tech-savvy developers").
-   Identify the core offer (e.g., "Open-source developer tool").
-   Determine the conversion goal (e.g., "GitHub stars" vs "Enterprise leads").
**Output**: **Intent Manifest**.

### Stage 2: Design Brief Synthesis
**Input**: Intent Manifest.
**Process**:
-   Map intent to visual metaphors (e.g., "Open-source" -> "Transparency, Grid systems, Rawness").
-   Select an emotional palette (e.g., "Trust, Innovation, Speed").
-   Establish the "Design Voice" (e.g., "Minimalist, Expert, Direct").
**Output**: **Design Brief** (Human/Agent readable).

### Stage 3: Design Strategy
**Input**: Design Brief.
**Process**:
-   Retrieve successful patterns from the **Knowledge Graph** based on audience/goal.
-   Select a Layout Archetype (e.g., "Bento Grid" for feature-rich products).
-   Define Typography & Color Strategy.
-   Plan the Information Architecture (Content Hierarchy).
**Output**: **Design Strategy Document**.

### Stage 4: DSL Generation
**Input**: Design Strategy Document.
**Process**:
-   Map semantic strategies to the **Design DSL**.
-   Instantiate specific sections and components.
-   Inject motion and interaction intentions.
**Output**: **Initial Design DSL**.

## 2. Agentic Reasoning Principles
The Intelligence Layer operates as an agentic loop, not a linear script:

-   **Contextual Awareness**: The engine queries the **Local Memory** to see if the user has a "Brand Style" that must be respected.
-   **Justification**: Every decision in the Design Strategy must be linked back to a goal in the Design Brief (e.g., "Using high-contrast typography to emphasize the 'Expert' brand voice").
-   **Multi-Turn Refinement**: If an agent says "Make it more premium," the Intelligence Layer does not just change a color; it re-evaluates the Design Brief, which may lead to a change in spacing, motion, and typography simultaneously.

## 3. Interaction with OpenClaw
The Intelligence Layer is exposed to OpenClaw agents through a set of specialized tools:
-   `generate_design_brief(intent)`
-   `refine_strategy(feedback)`
-   `apply_brand_memory(dsl, brand_id)`
-   `evaluate_intent_alignment(dsl, intent)`

## 4. Collaborative Intelligence
This layer allows multiple agents to collaborate on a design. For example:
-   **Agent A (Strategist)**: Generates the Design Brief.
-   **Agent B (Designer)**: Turns the Brief into a Strategy.
-   **Agent C (Critic)**: Challenges the Strategy.
-   **Intelligence Layer**: Mediates the conflict and updates the DSL.
