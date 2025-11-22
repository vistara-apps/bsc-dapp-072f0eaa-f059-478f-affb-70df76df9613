'use client';

import { CheckCircleIcon, ChartBarIcon, LockClosedIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

const features = [
  {
    icon: CheckCircleIcon,
    title: 'Transparent Preference Protocol (TPP)',
    description: 'Cryptographically attest to your preferences and audit recommendation algorithms for complete transparency.',
  },
  {
    icon: ChartBarIcon,
    title: 'Fair Discovery Mechanism (FDM)',
    description: 'Smart contracts ensure new and niche content gets equitable visibility, preventing algorithmic monopolies.',
  },
  {
    icon: LockClosedIcon,
    title: 'Immutable Taste Profiles (ITP)',
    description: 'Build a verifiable, portable identity of your interests that you own and control across all dApps.',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Decentralized Reputation Marketplace (DRM)',
    description: 'Earn BEP20 tokens for quality recommendations and spend them on premium insights or content promotion.',
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Core Features</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            AffinityChain combines cutting-edge blockchain technology with user-centric design to revolutionize recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-surface p-8 rounded-lg border border-gray-800 hover:border-primary/50 transition-all duration-250 shadow-card"
            >
              <feature.icon className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
