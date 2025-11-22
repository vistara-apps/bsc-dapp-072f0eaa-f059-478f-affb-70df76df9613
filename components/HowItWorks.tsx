'use client';

const steps = [
  {
    number: '01',
    title: 'Connect Your Wallet',
    description: 'Connect your BSC-compatible wallet (MetaMask, Trust Wallet, etc.) to get started.',
  },
  {
    number: '02',
    title: 'Create Your Taste Profile',
    description: 'Define your preferences and interests. Your profile is stored on-chain and owned by you.',
  },
  {
    number: '03',
    title: 'Discover & Recommend',
    description: 'Explore transparent recommendations and submit your own verifiable recommendations.',
  },
  {
    number: '04',
    title: 'Earn Rewards',
    description: 'Get rewarded with DRM tokens for quality contributions and build your reputation.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get started with AffinityChain in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-primary/20 mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
