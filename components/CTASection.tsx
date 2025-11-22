'use client';

import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Take Control?</h2>
        <p className="text-xl text-gray-300 mb-8">
          Join AffinityChain today and start building your verifiable reputation on BSC.
        </p>
        <Link 
          href="/profile" 
          className="inline-block px-8 py-4 bg-primary text-text-dark font-semibold rounded-lg hover:bg-accent transition-all duration-250 shadow-card"
        >
          Get Started Now
        </Link>
      </div>
    </section>
  );
}
