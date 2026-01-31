import { PromptNode } from './types';
import { 
  Video, 
  Camera, 
  Code2, 
  Terminal, 
  TrendingUp, 
  Zap, 
  Rocket, 
  Archive, 
  Layout, 
  Scale, 
  Database, 
  Briefcase 
} from 'lucide-react';

export const NODES: PromptNode[] = [
  {
    id: 'product',
    name: 'Product Architect',
    description: 'Technical PRDs, feature prioritization, and roadmap engineering.',
    icon: 'Archive',
    color: '#3b82f6'
  },
  {
    id: 'marketing',
    name: 'Growth Strategist',
    description: 'Full-funnel acquisition, psychological triggers, and conversion optimization.',
    icon: 'TrendingUp',
    color: '#ec4899'
  },
  {
    id: 'legal',
    name: 'Legal Logic',
    description: 'Contract drafting, compliance frameworks, and risk assessment.',
    icon: 'Scale',
    color: '#6366f1'
  },
  {
    id: 'ux',
    name: 'Experience Designer',
    description: 'User flows, design system documentation, and accessibility.',
    icon: 'Layout',
    color: '#f59e0b'
  },
  {
    id: 'data',
    name: 'Data Architect',
    description: 'ETL pipelines, statistical modeling, and ML infrastructure.',
    icon: 'Database',
    color: '#10b981'
  },
  {
    id: 'video',
    name: 'Video Gen',
    description: 'Cinematic direction, lighting, and movement constraints.',
    icon: 'Video',
    color: '#ef4444'
  },
  {
    id: 'photo',
    name: 'Image Gen',
    description: 'Composition, lighting, lens specs, and artistic styles.',
    icon: 'Camera',
    color: '#8b5cf6'
  },
  {
    id: 'developer',
    name: 'Software Dev',
    description: 'System architecture, clean code, and debug strategies.',
    icon: 'Code2',
    color: '#14b8a6'
  },
  {
    id: 'js-engineer',
    name: 'JS/Web Expert',
    description: 'Frontend performance, React patterns, and modern tooling.',
    icon: 'Terminal',
    color: '#eab308'
  },
  {
    id: 'quant',
    name: 'Quant Trader',
    description: 'Alpha research, strategy backtesting, and risk models.',
    icon: 'TrendingUp',
    color: '#06b6d4'
  },
  {
    id: 'founder',
    name: 'Founder Mode',
    description: 'Pitching, hiring, fundraising, and scale strategy.',
    icon: 'Rocket',
    color: '#f97316'
  },
  {
    id: 'business',
    name: 'Business Ops',
    description: 'Process automation, standard operating procedures.',
    icon: 'Briefcase',
    color: '#64748b'
  }
];
