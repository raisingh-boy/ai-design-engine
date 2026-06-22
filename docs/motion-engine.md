# Motion & Interaction Engine

The Motion Engine is responsible for the temporal aspects of the design. It ensures that animations and interactions are not just "added on" but are an integral part of the design reasoning.

## 1. Semantic Motion Principles
The core innovation is the decoupling of **Intent** from **Implementation**. The engine reasons about motion in human-centric terms:

-   **Calm**: Slow transitions, low easing, subtle opacity shifts.
-   **Energetic**: Fast, springy, high-impact entrances.
-   **Playful**: Overshooting, bouncing, organic curves.
-   **Cinematic**: Large-scale reveals, parallax, focal shifts.
-   **Professional**: Linear, predictable, minimal distraction.

## 2. Motion Representation in the DSL
In the Design DSL, motion is represented at multiple levels:

### Global Motion Intent
Sets the "vibe" for the entire site.
```yaml
motion_system:
  global_intent: "Cinematic"
  physics: "Fluid"
```

### Component-Level Motion
Overrides the global intent for specific functional needs.
```yaml
section: "Hero"
motion:
  trigger: "onVisible"
  intent: "EpicReveal"
  stagger_children: 0.1
```

## 3. The Interaction System
The engine also understands how a user "talks" to the interface:
-   **Hover Intent**: "Subtle Lift" for buttons, "Glow" for cards.
-   **Scroll Progress**: Mapping scroll position to property shifts (e.g., background color changes or element scaling).
-   **3D Interactions**: Representing depth-based motion for WebGL or CSS 3D transforms.

## 4. Technical Mapping (Implementation)
The **Implementation Layer** takes these semantic intents and maps them to technical libraries:

-   **Next.js/React**: Translates "Cinematic" to `framer-motion` variants with specific `stiffness`, `damping`, and `mass` parameters.
-   **Framer**: Maps DSL intents to Framer's internal animation engine.
-   **Vanilla CSS**: Generates `@keyframes` and transitions for lightweight environments.

## 5. Motion Logic & Accessibility
The Motion Engine includes built-in safeguards:
-   **Reduced Motion Support**: Automatically disables or simplifies motion if the user's OS preference is set to "reduced motion."
-   **Cognitive Load Balance**: The **Design Critic** ensures that there aren't too many competing animations that distract from the primary goal.
-   **Performance Optimization**: Prioritizes GPU-accelerated properties (transform, opacity) and avoids layout shifts.

## 6. Learning Motion Patterns
Just like layouts, the engine learns motion patterns from the wild:
-   Extracting "Scroll-driven animation" logic from high-end landing pages.
-   Analyzing the relationship between "Brand Emotion" and "Animation Timing."
