'use client';

import { useState } from 'react';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/solid';

interface PreferenceEditorProps {
  variant?: 'category-based' | 'free-form';
}

const categories = [
  'Technology', 'Art', 'Music', 'Gaming', 'DeFi', 'NFTs', 
  'Education', 'Entertainment', 'Sports', 'Science'
];

export function PreferenceEditor({ variant = 'category-based' }: PreferenceEditorProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Technology', 'DeFi']);
  const [customPreference, setCustomPreference] = useState('');

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const addCustomPreference = () => {
    if (customPreference.trim() && !selectedCategories.includes(customPreference.trim())) {
      setSelectedCategories([...selectedCategories, customPreference.trim()]);
      setCustomPreference('');
    }
  };

  return (
    <div className="bg-surface p-6 rounded-lg border border-gray-800 shadow-card">
      <h3 className="text-xl font-semibold mb-4">Taste Preferences</h3>
      
      {variant === 'category-based' && (
        <div className="mb-6">
          <p className="text-sm text-gray-400 mb-4">Select categories that interest you:</p>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => toggleCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  selectedCategories.includes(category)
                    ? 'bg-primary text-text-dark'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-4">Add custom preferences:</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={customPreference}
            onChange={(e) => setCustomPreference(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCustomPreference()}
            placeholder="e.g., Sci-Fi, Blockchain Gaming"
            className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-text-light placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-150"
          />
          <button
            onClick={addCustomPreference}
            className="px-4 py-2 bg-primary text-text-dark rounded-lg hover:bg-accent transition-all duration-150 flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add</span>
          </button>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-4">Your selected preferences:</p>
        <div className="flex flex-wrap gap-2">
          {selectedCategories.map(pref => (
            <div
              key={pref}
              className="px-4 py-2 bg-primary/20 border border-primary/50 rounded-lg text-sm font-medium flex items-center space-x-2"
            >
              <span>{pref}</span>
              <button
                onClick={() => toggleCategory(pref)}
                className="text-primary hover:text-accent transition-colors duration-150"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full px-6 py-3 bg-primary text-text-dark font-semibold rounded-lg hover:bg-accent transition-all duration-250 shadow-card">
        Save & Attest Preferences
      </button>
    </div>
  );
}
