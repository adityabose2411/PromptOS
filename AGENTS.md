## Project Summary
PromptOS is a high-performance, structured Prompt Generator OS designed for professionals, SaaS founders, and enterprises. It treats prompting as the operating system for AI-first businesses, converting human intent into high-quality, executable prompts through a universal framework (Role, Objective, Context, Constraints, Reasoning, Output, Validation).

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Components**: Radix UI
- **Language**: TypeScript

## Architecture
- `src/lib/types.ts`: Core interfaces for nodes and prompts.
- `src/lib/constants.ts`: Node registry with metadata (including new Product, Growth, Legal, UX, and Data nodes).
- `src/lib/engine.ts`: Logical synthesis engine for generating structured prompts.
- `src/components/`: Modular UI components (Sidebar, Navbar, Generator, Dashboard).
- `src/app/`: App router pages including Auth and the main OS interface.

## User Preferences
- **Aesthetic**: Modern, futuristic SaaS (dark mode, glassmorphism, high-contrast accents).
- **Functionality**: Open-source feel (accessible without login), structured output, interactive flows.

## Project Guidelines
- Follow the Universal Prompt Framework for all generation logic.
- Maintain type safety across all logic nodes.
- Use `framer-motion` for all state transitions to enhance the "OS" feel.
- No technical jargon in user-facing copy unless relevant to the specific node.

## Common Patterns
- **Logic Node Structure**: Each node defines a unique persona and set of heuristics in the engine.
- **Payload Copying**: One-click executable payload export for direct use in AI models.
