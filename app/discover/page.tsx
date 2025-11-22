import { AppShell } from '@/components/AppShell';
import { RecommendationFeed } from '@/components/RecommendationFeed';
import { FilterPanel } from '@/components/FilterPanel';

export default function DiscoverPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-semibold mb-8">Discover Content</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <FilterPanel />
          </div>
          <div className="lg:col-span-3">
            <RecommendationFeed variant="discovery" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
