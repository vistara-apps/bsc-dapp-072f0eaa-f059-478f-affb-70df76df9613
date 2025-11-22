'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">AffinityChain</h3>
            <p className="text-sm text-gray-400">
              Verifiable Recommendations & On-Chain Affinity for a Fairer Decentralized Web
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-text-light mb-4">Product</h4>
            <ul className="space-y-2">
              <li><Link href="/discover" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">Discover</Link></li>
              <li><Link href="/recommend" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">Recommend</Link></li>
              <li><Link href="/profile" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">Profile</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-text-light mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="https://docs.bnbchain.org" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">BSC Docs</a></li>
              <li><a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">BSCScan</a></li>
              <li><a href="https://docs.ipfs.tech" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">IPFS Docs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-text-light mb-4">Community</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">Twitter</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">Discord</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-accent transition-colors duration-150">GitHub</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-400">
            © 2024 AffinityChain. Built on Binance Smart Chain.
          </p>
        </div>
      </div>
    </footer>
  );
}
