'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { PromptGenerator } from './PromptGenerator';
import { NodeCategory } from '@/lib/types';
import { NODES } from '@/lib/constants';
import { motion } from 'framer-motion';

export function Dashboard() {
  const [activeNode, setActiveNode] = useState<NodeCategory>('product');

  const nodeData = NODES.find(n => n.id === activeNode)!;

  return (
    <div className="flex h-full min-h-[800px] w-full bg-zinc-950/20 overflow-hidden">
      <Sidebar activeNode={activeNode} onNodeSelect={setActiveNode} />
      
      <main className="flex-1 overflow-y-auto custom-scrollbar bg-black/40">
        <div className="mx-auto max-w-4xl px-12 py-16">
          <motion.div
            key={activeNode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <span 
                className="text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400"
              >
                Instance active
              </span>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            
            <div className="flex items-end justify-between gap-8 mb-6">
              <div className="space-y-2">
                <h1 className="text-5xl font-black tracking-tighter text-white sm:text-6xl">
                  {nodeData.name}
                </h1>
                <p className="text-xl text-zinc-500 max-w-2xl font-medium leading-relaxed">
                  {nodeData.description}
                </p>
              </div>
              <div 
                className="h-16 w-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 shrink-0"
                style={{ color: nodeData.color }}
              >
                {/* Dynamically render icon if needed, but the sidebar has it */}
                <div className="h-3 w-3 rounded-full animate-pulse" style={{ backgroundColor: nodeData.color, boxShadow: `0 0 20px ${nodeData.color}` }} />
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute -inset-4 bg-blue-500/5 blur-3xl rounded-[3rem] -z-10" />
            <PromptGenerator activeNodeId={activeNode} />
          </div>
          
          <footer className="mt-32 border-t border-white/5 pt-10 pb-8">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-700">
              <span>System: PromptOS v1.0.4</span>
              <span>Kernel: Stable-Logic-9</span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
