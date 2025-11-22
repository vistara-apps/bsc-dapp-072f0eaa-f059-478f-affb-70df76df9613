'use client';

import { useAccount } from 'wagmi';
import { UserCircleIcon, StarIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

interface UserProfileCardProps {
  variant?: 'compact' | 'expanded';
}

export function UserProfileCard({ variant = 'compact' }: UserProfileCardProps) {
  const { address, isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="bg-surface p-6 rounded-lg border border-gray-800 shadow-card">
        <div className="text-center">
          <UserCircleIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">Connect your wallet to view profile</p>
        </div>
      </div>
    );
  }

  const mockData = {
    reputationScore: 847,
    tokenBalance: '125.50',
    recommendationsGiven: 23,
    profileCompleteness: 75,
  };

  return (
    <div className="bg-surface p-6 rounded-lg border border-gray-800 shadow-card">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
          <UserCircleIcon className="h-12 w-12 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </h3>
          <p className="text-sm text-gray-400">BSC Mainnet</p>
        </div>
      </div>

      {variant === 'expanded' && (
        <>
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <StarIcon className="h-5 w-5 text-primary" />
                <span className="text-sm text-gray-400">Reputation Score</span>
              </div>
              <span className="text-lg font-semibold text-primary">{mockData.reputationScore}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CurrencyDollarIcon className="h-5 w-5 text-accent" />
                <span className="text-sm text-gray-400">DRM Tokens</span>
              </div>
              <span className="text-lg font-semibold text-accent">{mockData.tokenBalance}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Recommendations</span>
              <span className="text-lg font-semibold">{mockData.recommendationsGiven}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Profile Completeness</span>
              <span className="text-sm font-semibold">{mockData.profileCompleteness}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-400"
                style={{ width: `${mockData.profileCompleteness}%` }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
