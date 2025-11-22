'use client';

import Link from 'next/link';
import { SparklesIcon, ShieldCheckIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface to-bg py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Own Your Taste, Earn Your Reputation
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            AffinityChain brings transparency to recommendations and puts you in control of your verifiable taste profile on the Binance Smart Chain.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/discover" 
              className="px-8 py-4 bg-primary text-text-dark font-semibold rounded-lg hover:bg-accent transition-all duration-250 shadow-card"
            >
              Start Discovering
            </Link>
            <Link 
              href="/profile" 
              className="px-8 py-4 bg-surface text-text-light font-semibold rounded-lg border border-gray-700 hover:border-primary transition-all duration-250"
            >
              Create Profile
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <ShieldCheckIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Transparent & Fair</h3>
              <p className="text-sm text-gray-400">Auditable algorithms ensure unbiased recommendations</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <SparklesIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">User-Owned Identity</h3>
              <p className="text-sm text-gray-400">Your taste profile is portable and verifiable</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CurrencyDollarIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Earn Rewards</h3>
              <p className="text-sm text-gray-400">Get paid for quality recommendations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
