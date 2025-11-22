import { AppShell } from '@/components/AppShell';
import { RecommendationForm } from '@/components/RecommendationForm';

export default function RecommendPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-semibold mb-8">Submit a Recommendation</h1>
        <RecommendationForm />
      </div>
    </AppShell>
  );
}
