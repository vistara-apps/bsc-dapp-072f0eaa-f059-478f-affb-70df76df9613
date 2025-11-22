import { AppShell } from '@/components/AppShell';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { HowItWorks } from '@/components/HowItWorks';
import { CTASection } from '@/components/CTASection';

export default function Home() {
  return (
    <AppShell>
      <HeroSection />
      <FeaturesGrid />
      <HowItWorks />
      <CTASection />
    </AppShell>
  );
}
