'use client';

import { NODES } from '@/lib/constants';
import { NodeCategory } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  activeNode: NodeCategory;
  onNodeSelect: (id: NodeCategory) => void;
}

export function Sidebar({ activeNode, onNodeSelect }: SidebarProps) {
  return (
    <div className="flex h-full w-72 flex-col border-r border-white/5 bg-zinc-950/80 backdrop-blur-3xl overflow-hidden">
      <div className="flex flex-col gap-6 p-6 overflow-y-auto custom-scrollbar h-full">
        <div className="flex items-center justify-between px-2">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
            Node Registry
          </p>
          <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
        </div>
        
        <div className="space-y-2">
          {NODES.map((node) => {
            const Icon = (Icons as any)[node.icon];
            const isActive = activeNode === node.id;

            return (
              <button
                key={node.id}
                onClick={() => onNodeSelect(node.id)}
                className={cn(
                  "group relative flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-sm font-bold transition-all duration-300",
                  isActive 
                    ? "bg-white/[0.08] text-white shadow-[0_0_20px_rgba(0,0,0,0.3)] ring-1 ring-white/10" 
                    : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-bg"
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent rounded-2xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div 
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-110",
                    isActive 
                      ? "bg-white text-black shadow-lg" 
                      : "bg-zinc-900/50 text-zinc-600 group-hover:text-zinc-400 group-hover:bg-zinc-800"
                  )}
                  style={{ 
                    color: isActive ? 'black' : undefined,
                    boxShadow: isActive ? `0 0 20px ${node.color}40` : undefined
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                
                <div className="flex flex-col items-start overflow-hidden">
                  <span className={cn(
                    "truncate transition-colors",
                    isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                  )}>
                    {node.name}
                  </span>
                  <span className="truncate text-[9px] font-black uppercase tracking-widest opacity-30">
                    {node.id}
                  </span>
                </div>

                {isActive && (
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="h-1 w-1 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        <div className="mt-auto pt-8 border-t border-white/5">
          <div className="rounded-2xl bg-zinc-900/40 p-4 border border-white/5 group cursor-pointer hover:bg-zinc-900 transition-colors">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-2 w-2 rounded-full bg-zinc-700 group-hover:bg-blue-500 transition-colors" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">Auth Status</span>
            </div>
            <p className="text-[10px] text-zinc-600 font-mono">ID: OS_SESSION_LOCAL</p>
          </div>
        </div>
      </div>
    </div>
  );
}
