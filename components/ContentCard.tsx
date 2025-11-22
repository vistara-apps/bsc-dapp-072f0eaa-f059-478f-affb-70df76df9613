'use client';

import { StarIcon, ShieldCheckIcon, UserCircleIcon } from '@heroicons/react/24/solid';

interface ContentCardProps {
  content: {
    id: number;
    title: string;
    description: string;
    category: string;
    recommender: string;
    score: number;
    fairnessScore: number;
    imageUrl?: string;
  };
  variant?: 'small' | 'medium' | 'large';
}

export function ContentCard({ content, variant = 'medium' }: ContentCardProps) {
  return (
    <div className="bg-surface rounded-lg border border-gray-800 hover:border-primary/50 transition-all duration-250 shadow-card overflow-hidden">
      {content.imageUrl && variant !== 'small' && (
        <div className="aspect-video w-full overflow-hidden">
          <img 
            src={content.imageUrl} 
            alt={content.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
            {content.category}
          </span>
          <div className="flex items-center space-x-1">
            <StarIcon className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold">{content.score}</span>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-colors duration-150 cursor-pointer">
          {content.title}
        </h3>
        
        <p className="text-gray-400 mb-4 line-clamp-2">
          {content.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div className="flex items-center space-x-2">
            <UserCircleIcon className="h-5 w-5 text-gray-500" />
            <span className="text-sm text-gray-400">{content.recommender}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <ShieldCheckIcon className="h-5 w-5 text-success" />
            <span className="text-sm text-success font-semibold">{content.fairnessScore}% Fair</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button className="flex-1 px-4 py-2 bg-primary text-text-dark font-semibold rounded-lg hover:bg-accent transition-all duration-150">
            View Details
          </button>
          <button className="px-4 py-2 bg-gray-800 text-text-light font-semibold rounded-lg hover:bg-gray-700 transition-all duration-150">
            Audit
          </button>
        </div>
      </div>
    </div>
  );
}
