'use client';

import { useState } from 'react';
import { FunnelIcon } from '@heroicons/react/24/solid';

const categories = ['All', 'Technology', 'DeFi', 'Gaming', 'NFTs', 'Education'];
const fairnessLevels = ['All', 'High (90%+)', 'Medium (70-89%)', 'Low (<70%)'];

export function FilterPanel() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFairness, setSelectedFairness] = useState('All');

  return (
    <div className="bg-surface p-6 rounded-lg border border-gray-800 shadow-card sticky top-24">
      <div className="flex items-center space-x-2 mb-6">
        <FunnelIcon className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Filters</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-semibold text-gray-400 mb-3 block">Category</label>
          <div className="space-y-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-150 ${
                  selectedCategory === category
                    ? 'bg-primary text-text-dark font-semibold'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-400 mb-3 block">Fairness Score</label>
          <div className="space-y-2">
            {fairnessLevels.map(level => (
              <button
                key={level}
                onClick={() => setSelectedFairness(level)}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-150 ${
                  selectedFairness === level
                    ? 'bg-primary text-text-dark font-semibold'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-400 mb-3 block">Score Range</label>
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            defaultValue="5"
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>10</span>
          </div>
        </div>

        <button className="w-full px-4 py-2 bg-gray-800 text-text-light font-semibold rounded-lg hover:bg-gray-700 transition-all duration-150">
          Reset Filters
        </button>
      </div>
    </div>
  );
}
