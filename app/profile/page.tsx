import { AppShell } from '@/components/AppShell';
import { UserProfileCard } from '@/components/UserProfileCard';
import { PreferenceEditor } from '@/components/PreferenceEditor';
import { ReputationHistory } from '@/components/ReputationHistory';

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-semibold mb-8">My Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <UserProfileCard variant="expanded" />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <PreferenceEditor variant="category-based" />
            <ReputationHistory />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
