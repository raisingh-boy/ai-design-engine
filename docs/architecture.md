# System Architecture

The OpenClaw Design Engine is built as a modular, distributed system where design intelligence is decoupled from technical implementation.

## 1. High-Level Architecture Diagram (Conceptual)

```mermaid
graph TD
    User[Human / OpenClaw Agent] -->|User Intent| IL[Intelligence Layer]

    subgraph "Design OS Core"
        IL -->|Brief & Strategy| DSL[Design DSL Generator]
        DSL -->|Internal DSL| Critic[Design Critic System]
        Critic -->|Feedback / Approval| DSL

        KG[(Knowledge Graph)] <--> IL
        KG <--> Critic

        Mem[(Memory System)] <--> IL
        Mem <--> Critic
    end

    subgraph "Implementation Manifestation"
        DSL -->|Approved DSL| NextJS[Next.js Compiler]
        DSL -->|Approved DSL| Framer[Framer Compiler]
        DSL -->|Approved DSL| Native[Mobile Native Compiler]
    end

    subgraph "Continuous Learning"
        Web[Public Web] -->|Scraping / Vision| KS[Knowledge System]
        KS -->|Patterns & Principles| KG
    end
```

## 2. Module Boundaries

### A. Core Engine (The reasoning)
-   **Intelligence Layer**: The "Thinking" module. Responsible for the Intent -> Brief -> Strategy pipeline.
-   **DSL Generator**: The "Synthesis" module. Translates strategies into the semantic Design DSL.
-   **Design Critic**: The "Adversarial" module. Validates the DSL against design standards.

### B. Storage & Context (The data)
-   **Knowledge Graph**: A graph database (e.g., Neo4j or Memgraph) storing the relationships between design principles and patterns.
-   **Memory System**: A vector database (e.g., Milvus or Pinecone) for storing project-specific and global design memories.

### C. Compilers (The manifestation)
-   Modular "Exporters" that convert the validated DSL into framework-specific code. Each exporter is a standalone plugin.

## 3. Distributed Deployment Model
The architecture is designed to support three deployment modes:

-   **Local-First**: The reasoning engine and DSL generation run locally (e.g., as part of an OpenClaw gateway). Uses local LLMs (Ollama) and local vector storage (Chroma).
-   **Cloud-Native**: Heavy knowledge extraction, web crawling, and global memory processing happen on a distributed server cluster.
-   **Hybrid**: The user interacts with a local OpenClaw agent, while the agent queries a central "Design Knowledge Cloud" for the latest high-performing patterns.

## 4. API Contracts

### Intelligence Layer API
-   `POST /reason/brief`: Converts intent to a design brief.
-   `POST /reason/strategy`: Converts brief to a design strategy.
-   `GET /knowledge/search`: Queries the graph for patterns.

### DSL API
-   `POST /dsl/generate`: Creates a DSL from a strategy.
-   `POST /dsl/validate`: Runs the Critic against a DSL.
-   `POST /dsl/compile`: Sends DSL to a specific compiler (Next.js, etc.).

## 5. Security & Isolation
-   **Knowledge Sandbox**: Patterns extracted from the web are sanitized and validated in a sandbox before entering the Knowledge Graph.
-   **Code Generation Isolation**: Compilers operate in a restricted environment to ensure they don't generate malicious scripts.
-   **Privacy-Aware Memory**: Local Memory (brand data) is encrypted and never shared with the Global Memory without explicit user consent.
