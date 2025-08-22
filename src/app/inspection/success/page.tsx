
'use client'

import Link from 'next/link';
import { CheckCircle2, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';


export default function InspectionSuccessPage() {
    const router = useRouter();

    const handleLogout = () => {
        router.push('/');
    }
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="mt-4 text-2xl font-bold">Submission Successful!</CardTitle>
          <CardDescription>Your inspection proforma has been submitted successfully.</CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <Button className="w-full" asChild>
            <Link href="/dashboard">
              <LayoutDashboard className="mr-2 h-5 w-5" />
              Back to Dashboard
            </Link>
          </Button>
           <Button variant="outline" className="w-full" onClick={handleLogout}>
             <LogOut className="mr-2 h-5 w-5" />
             Logout
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
