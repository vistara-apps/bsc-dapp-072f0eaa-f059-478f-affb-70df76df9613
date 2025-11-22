'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { DocumentTextIcon, LinkIcon, SparklesIcon } from '@heroicons/react/24/solid';
import { TransactionStatus } from './TransactionStatus';

export function RecommendationForm() {
  const { isConnected } = useAccount();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technology',
    contentUrl: '',
    justification: '',
  });
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setTxStatus('pending');
    
    // Simulate transaction
    setTimeout(() => {
      setTxStatus('confirmed');
      setTimeout(() => setTxStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <div className="bg-surface p-8 rounded-lg border border-gray-800 shadow-card">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-400 mb-2">
            Content Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter content title"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-text-light placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-150"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-400 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe the content you're recommending"
            rows={4}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-text-light placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-150 resize-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-text-light focus:outline-none focus:border-primary transition-colors duration-150"
            >
              <option>Technology</option>
              <option>DeFi</option>
              <option>Gaming</option>
              <option>NFTs</option>
              <option>Education</option>
              <option>Art</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Content URL (Optional)
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="url"
                value={formData.contentUrl}
                onChange={(e) => setFormData({ ...formData, contentUrl: e.target.value })}
                placeholder="https://..."
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-text-light placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-150"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-400 mb-2">
            Recommendation Justification
          </label>
          <div className="relative">
            <DocumentTextIcon className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
            <textarea
              value={formData.justification}
              onChange={(e) => setFormData({ ...formData, justification: e.target.value })}
              placeholder="Explain why you're recommending this content and how it aligns with user preferences..."
              rows={4}
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-text-light placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-150 resize-none"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            This justification will be stored on IPFS and linked to your recommendation on-chain
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <SparklesIcon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-primary mb-1">Transparent & Verifiable</h4>
              <p className="text-xs text-gray-400">
                Your recommendation will be cryptographically signed and stored on BSC. 
                The justification will be uploaded to IPFS for transparency and auditability.
              </p>
            </div>
          </div>
        </div>

        {txStatus !== 'idle' && (
          <TransactionStatus variant={txStatus} />
        )}

        <button
          type="submit"
          disabled={!isConnected || txStatus === 'pending'}
          className="w-full px-6 py-4 bg-primary text-text-dark font-semibold rounded-lg hover:bg-accent transition-all duration-250 shadow-card disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {txStatus === 'pending' ? 'Submitting...' : 'Submit Recommendation'}
        </button>

        {!isConnected && (
          <p className="text-center text-sm text-gray-400">
            Please connect your wallet to submit a recommendation
          </p>
        )}
      </form>
    </div>
  );
}
