'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Chrome } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md space-y-8 rounded-3xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur-xl shadow-2xl"
      >
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="mb-6 hover:opacity-80 transition-opacity">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/1d58ece5-7e20-4a90-8c1e-b10d407d9e49/ChatGPT-Image-Jan-31-2026-03_50_56-PM-1769858765294.png?width=8000&height=8000&resize=contain"
              alt="PromptOS Logo"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Access PromptOS</h1>
          <p className="mt-2 text-sm text-zinc-400">Initialize your neural interface</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 px-1">Email Node</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full rounded-xl border border-white/5 bg-black/40 p-3 text-sm text-zinc-200 placeholder:text-zinc-700 focus:border-blue-500/50 focus:outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 px-1">Access Key</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/5 bg-black/40 p-3 text-sm text-zinc-200 placeholder:text-zinc-700 focus:border-blue-500/50 focus:outline-none transition-all"
            />
          </div>
        </div>

        <button className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 active:scale-[0.98]">
          Authorize Session
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-zinc-900 px-2 text-zinc-500 tracking-widest">Federated Auth</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-white/5 py-2.5 text-xs font-medium text-zinc-300 transition-all hover:bg-white/10">
            <Github className="h-4 w-4" />
            GitHub
          </button>
          <button className="flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-white/5 py-2.5 text-xs font-medium text-zinc-300 transition-all hover:bg-white/10">
            <Chrome className="h-4 w-4" />
            Google
          </button>
        </div>

        <p className="text-center text-xs text-zinc-500">
          New operative?{' '}
          <Link href="/signup" className="font-semibold text-blue-500 hover:text-blue-400">
            Register Node
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
