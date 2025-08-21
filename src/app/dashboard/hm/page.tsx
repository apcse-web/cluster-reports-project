import { Header } from '@/components/dashboard/header';
import { ClusterReport } from '@/components/hm/cluster-report';
import { mockSchools } from '@/lib/mock-data';

export default function HMDashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <ClusterReport schools={mockSchools} />
      </main>
    </div>
  );
}
