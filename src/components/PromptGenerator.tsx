'use client';

import { useState } from 'react';
import { NodeCategory, UniversalPrompt } from '@/lib/types';
import { generatePrompt, formatPrompt } from '@/lib/engine';
import { NODES } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Copy, Check, Sparkles, RefreshCcw } from 'lucide-react';

interface PromptGeneratorProps {
  activeNodeId: NodeCategory;
}

export function PromptGenerator({ activeNodeId }: PromptGeneratorProps) {
  const [intent, setIntent] = useState('');
  const [generated, setGenerated] = useState<UniversalPrompt | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeNode = NODES.find(n => n.id === activeNodeId)!;

  const handleGenerate = () => {
    if (!intent.trim()) return;
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      const result = generatePrompt(activeNodeId, intent);
      setGenerated(result);
      setIsGenerating(false);
    }, 800);
  };

  const copyToClipboard = () => {
    if (!generated) return;
    navigator.clipboard.writeText(formatPrompt(generated));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Input Section */}
      <section className="relative rounded-2xl border border-white/10 bg-zinc-900/50 p-6 shadow-2xl backdrop-blur-sm">
        <div className="mb-4 flex items-center gap-3">
          <div 
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"
            style={{ color: activeNode.color }}
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Input Intent</h2>
            <p className="text-sm text-zinc-500">Define the goal for the {activeNode.name} logic node.</p>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="e.g., Build a scalable microservices architecture for a fintech app..."
            className="h-32 w-full resize-none rounded-xl border border-white/5 bg-black/40 p-4 text-zinc-200 placeholder:text-zinc-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !intent.trim()}
            className="absolute bottom-4 right-4 flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-all hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <RefreshCcw className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {isGenerating ? 'Architecting...' : 'Generate OS Prompt'}
          </button>
        </div>
      </section>

      {/* Output Section */}
      <AnimatePresence mode="wait">
        {generated && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden shadow-2xl backdrop-blur-sm"
          >
            <div className="flex items-center justify-between border-b border-white/5 bg-white/5 px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Executable Prompt Output</span>
              </div>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Payload'}
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Role</label>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{generated.role}</p>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Reasoning Strategy</label>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{generated.reasoningStrategy}</p>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Objective</label>
                <p className="mt-1 text-sm text-zinc-300 leading-relaxed">{generated.objective}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Constraints</label>
                  <ul className="mt-2 space-y-1">
                    {generated.constraints.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Validation Steps</label>
                  <ul className="mt-2 space-y-1">
                    {generated.validationSteps.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-green-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl bg-black/60 p-4 border border-white/5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Raw Executable Code</label>
                <pre className="mt-2 whitespace-pre-wrap text-xs text-zinc-400 font-mono leading-relaxed">
                  {formatPrompt(generated)}
                </pre>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
