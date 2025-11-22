'use client';

import { ContentCard } from './ContentCard';

interface RecommendationFeedProps {
  variant?: 'personal' | 'discovery';
}

const mockRecommendations = [
  {
    id: 1,
    title: 'The Future of DeFi on BSC',
    description: 'An in-depth analysis of emerging DeFi protocols on Binance Smart Chain',
    category: 'DeFi',
    recommender: '0x1234...5678',
    score: 9.2,
    fairnessScore: 95,
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    title: 'NFT Gaming Revolution',
    description: 'How blockchain gaming is transforming the entertainment industry',
    category: 'Gaming',
    recommender: '0xabcd...efgh',
    score: 8.7,
    fairnessScore: 88,
    imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    title: 'Smart Contract Security Best Practices',
    description: 'Essential security patterns for BSC smart contract development',
    category: 'Technology',
    recommender: '0x9876...5432',
    score: 9.5,
    fairnessScore: 92,
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop',
  },
];

export function RecommendationFeed({ variant = 'discovery' }: RecommendationFeedProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">
          {variant === 'personal' ? 'Your Recommendations' : 'Discover Content'}
        </h2>
        <select className="px-4 py-2 bg-surface border border-gray-700 rounded-lg text-text-light focus:outline-none focus:border-primary transition-colors duration-150">
          <option>Most Recent</option>
          <option>Highest Rated</option>
          <option>Most Fair</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockRecommendations.map(rec => (
          <ContentCard key={rec.id} content={rec} variant="large" />
        ))}
      </div>
    </div>
  );
}
