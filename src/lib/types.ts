import { LucideIcon } from 'lucide-react';

export type NodeCategory = 
  | 'video' 
  | 'photo' 
  | 'developer' 
  | 'js-engineer' 
  | 'quant' 
  | 'marketing' 
  | 'founder' 
  | 'product' 
  | 'ux' 
  | 'legal' 
  | 'data' 
  | 'business';

export interface PromptNode {
  id: NodeCategory;
  name: string;
  description: string;
  icon: string; // SVG path or Lucide name
  color: string;
}

export interface UniversalPrompt {
  role: string;
  objective: string;
  context: string;
  constraints: string[];
  reasoningStrategy: string;
  outputFormat: string;
  validationSteps: string[];
}

export interface GeneratedPrompt {
  raw: string;
  structured: UniversalPrompt;
  category: NodeCategory;
  timestamp: number;
}
