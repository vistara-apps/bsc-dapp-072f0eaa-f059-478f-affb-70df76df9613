'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ChartBarIcon, UserCircleIcon, SparklesIcon } from '@heroicons/react/24/solid';

export function Header() {
  return (
    <header className="bg-surface border-b border-gray-800 sticky top-0 z-50 shadow-elevated">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <ChartBarIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">AffinityChain</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/discover" className="flex items-center space-x-2 text-text-light hover:text-accent transition-colors duration-150">
              <SparklesIcon className="h-5 w-5" />
              <span>Discover</span>
            </Link>
            <Link href="/recommend" className="flex items-center space-x-2 text-text-light hover:text-accent transition-colors duration-150">
              <ChartBarIcon className="h-5 w-5" />
              <span>Recommend</span>
            </Link>
            <Link href="/profile" className="flex items-center space-x-2 text-text-light hover:text-accent transition-colors duration-150">
              <UserCircleIcon className="h-5 w-5" />
              <span>Profile</span>
            </Link>
          </nav>

          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
