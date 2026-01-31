'use client';

import { Navbar } from '@/components/Navbar';
import { Dashboard } from '@/components/Dashboard';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Shield, Zap, Globe, ArrowRight, Layers, Cpu, Code, BarChart3, Fingerprint } from 'lucide-react';
import { NODES } from '@/lib/constants';
import { useRef } from 'react';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />
      
      {/* Decorative Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-4 sm:px-6 lg:px-8 z-10">
        <motion.div 
          style={{ opacity, scale }}
          className="relative mx-auto max-w-6xl text-center"
        >
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl pointer-events-none -z-10">
            <div className="absolute top-0 left-1/4 w-[60%] h-[60%] bg-blue-500/10 blur-[150px] rounded-full animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-[60%] h-[60%] bg-purple-500/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-6 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-blue-400 backdrop-blur-md mb-10"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-blue-300" />
              Intelligence Engineering Framework
            </motion.div>

            <h1 className="text-7xl font-black tracking-tighter sm:text-9xl lg:text-[10rem] leading-[0.8] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-zinc-700 pb-6">
              THE OS FOR <br />
              <span className="text-blue-500">HUMAN INTENT.</span>
            </h1>
            
            <p className="mt-12 text-xl sm:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light tracking-wide italic">
              "Logic is the infrastructure of creation." <br />
              <span className="text-zinc-300 not-italic font-medium">Architect high-stakes prompts across 12+ specialized logic nodes.</span>
            </p>

            <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('interface')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative flex items-center gap-3 rounded-full bg-white px-10 py-5 text-xl font-black text-black transition-all hover:bg-zinc-200 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                Initialize Engine
                <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </motion.button>
              <a
                href="/signup"
                className="group flex items-center gap-2 text-xl font-bold text-zinc-400 hover:text-white transition-colors"
              >
                Create Instance
                <div className="h-px w-12 bg-zinc-800 group-hover:w-20 transition-all duration-500 group-hover:bg-blue-500" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Logic Node Showcase */}
      <section className="relative py-24 overflow-hidden border-y border-white/5 bg-zinc-950/80 backdrop-blur-md z-10 shadow-2xl">
        <div className="flex overflow-hidden group">
          <div className="flex gap-16 py-4 animate-scroll whitespace-nowrap">
            {[...NODES, ...NODES].map((node, i) => (
              <div key={`${node.id}-${i}`} className="flex items-center gap-4 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 cursor-default">
                <div className="h-3 w-3 rounded-full blur-[2px]" style={{ backgroundColor: node.color, boxShadow: `0 0 15px ${node.color}` }} />
                <span className="text-sm font-black tracking-[0.25em] uppercase text-zinc-300 group-hover:text-white">{node.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section className="relative py-40 px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Fingerprint className="h-10 w-10 text-blue-500" />,
                title: "Role Definition",
                desc: "Every payload starts with a high-fidelity persona, anchoring the AI in professional expertise with surgical precision.",
                color: "blue"
              },
              {
                icon: <Layers className="h-10 w-10 text-purple-500" />,
                title: "Constraint Stack",
                desc: "Multi-layered logic boundaries prevent hallucinations and ensure output adheres to strict technical requirements.",
                color: "purple"
              },
              {
                icon: <Zap className="h-10 w-10 text-yellow-500" />,
                title: "Validation Protocol",
                desc: "Integrated self-correction and reasoning steps ensure the generated output is ready for production environments.",
                color: "yellow"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative p-10 rounded-[3rem] border border-white/5 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`mb-8 p-4 rounded-2xl bg-${feature.color}-500/10 w-fit group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-white mb-5 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-400 text-lg leading-relaxed font-medium">
                  {feature.desc}
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-blue-400 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  Read Protocol <ArrowRight className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main OS Interface */}
      <section id="interface" className="relative z-10 border-t border-white/10 bg-black pt-32 pb-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-20 text-center">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-5xl font-black tracking-tighter sm:text-7xl text-white mb-8"
            >
              PROMPT.OS <span className="text-blue-500">v1.0</span>
            </motion.h2>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto leading-relaxed">
              The core synthesis engine. Choose a specialized logic node and architect your executable payload.
            </p>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[3rem] border border-white/10 bg-zinc-900/40 backdrop-blur-2xl overflow-hidden shadow-[0_0_100px_rgba(37,99,235,0.15)] ring-1 ring-white/10"
          >
            <Dashboard />
          </motion.div>
        </div>
      </section>

      {/* Metrics / Social Proof */}
      <section className="py-40 px-4 z-10 bg-zinc-950 border-y border-white/5">
        <div className="mx-auto max-w-7xl text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-24">
            {[
              { label: "Logic Nodes", value: "12+" },
              { label: "Payloads Run", value: "1.4M+" },
              { label: "Logic Accuracy", value: "99.9%" },
              { label: "System Latency", value: "0ms" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-6xl font-black text-white mb-3 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
                  {stat.value}
                </div>
                <div className="text-xs font-black text-blue-500 uppercase tracking-[0.4em]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-60 px-4 text-center z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_50%)]" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <h2 className="text-6xl font-black tracking-tighter text-white sm:text-8xl mb-10 leading-[0.9]">
            RUN YOUR VISION <br />
            ON <span className="text-blue-500">PROMPT LOGIC.</span>
          </h2>
          <p className="text-zinc-400 text-2xl max-w-3xl mx-auto mb-16 font-light leading-relaxed">
            Stop guessing. Start engineering. Initialize your instance and convert raw intent into structural infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/signup"
              className="rounded-full bg-white px-12 py-6 text-2xl font-black text-black transition-all hover:bg-zinc-200 shadow-2xl shadow-white/10"
            >
              Get Full Access
            </motion.a>
            <a
              href="#"
              className="group flex items-center gap-3 text-2xl font-bold text-white hover:text-blue-400 transition-colors"
            >
              Logic Docs 
              <div className="p-2 rounded-full border border-white/20 group-hover:border-blue-500/50 transition-colors">
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-32 px-4 border-t border-white/5 z-10 bg-black overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-6">
              <span className="text-3xl font-black tracking-tighter">PROMPT.OS</span>
              <p className="text-zinc-500 max-w-sm text-sm font-medium leading-relaxed">
              The high-stakes framework for intelligence engineering. Built for architects of the next digital era.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Nodes</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Product</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Growth</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Legal</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Terms</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Connect</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Discord</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mx-auto max-w-7xl mt-24 pt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xs font-mono text-zinc-600 tracking-widest">
            © 2026 PROMPT OS INC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">All Systems Operational</span>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
