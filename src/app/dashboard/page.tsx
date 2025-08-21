
import { Header } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePlus2, Eye } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-headline">
              Inspecting Officer Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/inspection/new">
                <FilePlus2 className="mr-2 h-5 w-5" />
                Fill New Inspection Proforma
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link href="/dashboard/officer/reports">
                <Eye className="mr-2 h-5 w-5" />
                View Filled Proformas
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
