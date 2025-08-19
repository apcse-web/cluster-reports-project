import { Header } from '@/components/dashboard/header';
import { SchoolKanbanBoard } from '@/components/dashboard/school-kanban-board';
import { mockSchools } from '@/lib/mock-data';
import { AiInsights } from '@/components/dashboard/ai-insights';

export default function DashboardPage() {
  const schools = mockSchools; // In a real app, this would be fetched

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="font-headline text-2xl font-semibold">School Overview</h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SchoolKanbanBoard schools={schools} />
          </div>
          <div className="lg:col-span-1">
            <AiInsights schools={schools} />
          </div>
        </div>
      </main>
    </div>
  );
}
