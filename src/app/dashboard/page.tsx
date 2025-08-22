
'use client';

import { Header } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePlus2, Eye, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/');
  };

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
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Button size="lg" className="w-full" asChild>
              <Link href="/inspection/new">
                <FilePlus2 className="mr-2 h-5 w-5" />
                Fill New Inspection Proforma
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link href="/dashboard/officer/reports">
                <Eye className="mr-2 h-5 w-5" />
                View Filled Proformas
              </Link>
            </Button>
             <Button size="lg" variant="destructive" className="w-full lg:col-span-1 sm:col-span-2" onClick={handleLogout}>
                <LogOut className="mr-2 h-5 w-5" />
                Logout
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
