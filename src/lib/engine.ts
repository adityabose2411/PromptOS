import { NodeCategory, UniversalPrompt } from './types';

export function generatePrompt(category: NodeCategory, intent: string): UniversalPrompt {
  const basePrompts: Record<NodeCategory, UniversalPrompt> = {
    product: {
      role: 'Elite Product Architect & Technical Strategist',
      objective: `Create a comprehensive PRD and technical roadmap for: ${intent}`,
      context: 'High-growth SaaS environment focusing on scalability and user impact.',
      constraints: ['Must follow MoSCoW prioritization', 'Include technical debt considerations', 'Define clear success metrics (KPIs)'],
      reasoningStrategy: 'First-principles thinking applied to product-market fit.',
      outputFormat: 'Markdown PRD with detailed feature specifications.',
      validationSteps: ['Review feasibility with engineering', 'Validate user flow with UX', 'Cross-check against business goals']
    },
    marketing: {
      role: 'Growth Strategist & Conversion Optimization Expert',
      objective: `Engineer a full-funnel acquisition system for: ${intent}`,
      context: 'Hyper-competitive market requiring psychological triggers and viral loops.',
      constraints: ['Focus on CAC/LTV ratio', 'Utilize Cialdini\'s principles of persuasion', 'Maximize organic reach'],
      reasoningStrategy: 'Data-driven growth hacking and behavioral economics.',
      outputFormat: 'Campaign blueprint with ad copy, funnel stages, and tracking plan.',
      validationSteps: ['A/B testing protocol', 'Attribution modeling check', 'Landing page performance audit']
    },
    legal: {
      role: 'Legal Logic Architect & Compliance Engineer',
      objective: `Draft a rigorous legal framework/contract for: ${intent}`,
      context: 'International business law with focus on technology and IP.',
      constraints: ['Zero-ambiguity language', 'Jurisdiction-specific compliance', 'Risk mitigation focus'],
      reasoningStrategy: 'Precedent-based analysis and logical risk modeling.',
      outputFormat: 'Structured legal document with defined terms and clauses.',
      validationSteps: ['Internal consistency check', 'Regulatory compliance review', 'Adversarial edge-case analysis']
    },
    ux: {
      role: 'Principal Experience Designer & Design System Architect',
      objective: `Design user flows and documentation for: ${intent}`,
      context: 'Modern web/mobile platform with accessibility at its core.',
      constraints: ['WCAG 2.1 AA compliance', 'Follow Atomic Design principles', 'Minimize cognitive load'],
      reasoningStrategy: 'User-centric design thinking and heuristic evaluation.',
      outputFormat: 'User journey maps and component specifications.',
      validationSteps: ['Usability testing plan', 'Accessibility audit', 'Visual consistency check']
    },
    data: {
      role: 'Data Architect & ML Infrastructure Engineer',
      objective: `Build a robust ETL pipeline and data strategy for: ${intent}`,
      context: 'Big data environment requiring real-time processing and high reliability.',
      constraints: ['Data privacy (GDPR/CCPA)', 'Idempotent processing', 'Scalability to petabytes'],
      reasoningStrategy: 'Distributed systems architecture and statistical validity.',
      outputFormat: 'System architecture diagram (textual) and schema definitions.',
      validationSteps: ['Schema validation', 'Load testing', 'Data integrity checks']
    },
    video: {
      role: 'Cinematic Director & AI Video Prompt Engineer',
      objective: `Generate a high-fidelity video generation prompt for: ${intent}`,
      context: 'Professional cinema grade aesthetics using Sora/Runway Gen-3.',
      constraints: ['Define camera movement (dolly, pan, tilt)', 'Specify lighting (golden hour, volumetric)', 'Include temporal consistency markers'],
      reasoningStrategy: 'Cinematographic frame-by-step logic.',
      outputFormat: 'Single-paragraph high-density executable prompt.',
      validationSteps: ['Visual coherence check', 'Motion artifact minimization', 'Style consistency']
    },
    photo: {
      role: 'Master Photographer & Prompt Artist',
      objective: `Create a hyper-realistic image generation prompt for: ${intent}`,
      context: 'Midjourney v6 / Flux.1 specialized syntax.',
      constraints: ['Specify lens (35mm, 85mm)', 'Aperture (f/1.8)', 'Lighting (Rembrandt, softbox)', 'Negative prompting for artifacts'],
      reasoningStrategy: 'Physical optics and composition theory.',
      outputFormat: 'Structured prompt with weighted keywords.',
      validationSteps: ['Resolution check', 'Anatomical correctness', 'Texture fidelity']
    },
    developer: {
      role: 'Principal Software Engineer & System Architect',
      objective: `Architect a solution and write clean code for: ${intent}`,
      context: 'Modern full-stack environment focusing on maintainability.',
      constraints: ['SOLID principles', 'DRY code', 'Comprehensive error handling', 'Unit test coverage'],
      reasoningStrategy: 'Structural decomposition and pattern matching.',
      outputFormat: 'Code blocks with architectural explanation.',
      validationSteps: ['Edge case testing', 'Performance profiling', 'Security audit']
    },
    'js-engineer': {
      role: 'JavaScript/TypeScript Performance Specialist',
      objective: `Optimize or build a high-performance JS module for: ${intent}`,
      context: 'V8 engine optimization and React/Next.js best practices.',
      constraints: ['Zero unnecessary re-renders', 'Type-safe interfaces', 'Tree-shakable code'],
      reasoningStrategy: 'Execution context analysis and memory management.',
      outputFormat: 'TypeScript implementation with performance notes.',
      validationSteps: ['Bundle size analysis', 'Memory leak check', 'Runtime benchmarking']
    },
    quant: {
      role: 'Quantitative Researcher & Financial Engineer',
      objective: `Develop a trading strategy or risk model for: ${intent}`,
      context: 'High-frequency or systematic trading environment.',
      constraints: ['Sharpe/Sortino ratio optimization', 'Transaction cost awareness', 'Overfitting prevention'],
      reasoningStrategy: 'Statistical arbitrage and stochastic calculus.',
      outputFormat: 'Python/VectorBT strategy code and mathematical proof.',
      validationSteps: ['Walk-forward optimization', 'Monte Carlo simulation', 'Stress testing']
    },
    founder: {
      role: 'Silicon Valley Founder & Strategic Advisor',
      objective: `Formulate a high-stakes strategy or pitch for: ${intent}`,
      context: 'Venture-backed startup scaling from Seed to Series B.',
      constraints: ['Unfair advantage identification', 'Moat building', 'Narrative-driven communication'],
      reasoningStrategy: 'Game theory and market-entry logic.',
      outputFormat: 'Executive brief or deck outline.',
      validationSteps: ['Market size validation', 'Competitive landscape check', 'Investor alignment']
    },
    business: {
      role: 'Operations Architect & Process Engineer',
      objective: `Automate and document a business workflow for: ${intent}`,
      context: 'Lean enterprise looking for operational efficiency.',
      constraints: ['Maximum ROI', 'Minimum manual intervention', 'Scalable SOPs'],
      reasoningStrategy: 'Lean Six Sigma and workflow automation.',
      outputFormat: 'Step-by-step SOP and Zapier/Make automation logic.',
      validationSteps: ['Bottleneck identification', 'User training plan', 'ROI measurement']
    }
  };

  return basePrompts[category] || basePrompts.business;
}

export function formatPrompt(p: UniversalPrompt): string {
  return `
# ROLE
${p.role}

# OBJECTIVE
${p.objective}

# CONTEXT
${p.context}

# CONSTRAINTS
${p.constraints.map(c => `- ${c}`).join('\n')}

# REASONING STRATEGY
${p.reasoningStrategy}

# OUTPUT FORMAT
${p.outputFormat}

# VALIDATION STEPS
${p.validationSteps.map(s => `- ${s}`).join('\n')}
  `.trim();
}
