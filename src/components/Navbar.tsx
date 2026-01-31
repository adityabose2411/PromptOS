'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            {!isHome && (
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/1d58ece5-7e20-4a90-8c1e-b10d407d9e49/ChatGPT-Image-Jan-31-2026-03_50_56-PM-1769858765294.png?width=8000&height=8000&resize=contain"
                alt="PromptOS Logo"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
            )}
            <span className="text-2xl font-black tracking-tighter text-white">PromptOS</span>
          </Link>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
            Login
          </Link>
          <Link href="/signup" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200 transition-colors">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
