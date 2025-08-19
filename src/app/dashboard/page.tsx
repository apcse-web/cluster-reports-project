import { Header } from '@/components/dashboard/header';
import { ClusterKanbanBoard } from '@/components/dashboard/cluster-kanban-board';
import { mockClusters } from '@/lib/mock-data';

export default function DashboardPage() {
  const clusters = mockClusters; // In a real app, this would be fetched

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="font-headline text-2xl font-semibold">Cluster Overview</h1>
        </div>
        <ClusterKanbanBoard clusters={clusters} />
      </main>
    </div>
  );
}
