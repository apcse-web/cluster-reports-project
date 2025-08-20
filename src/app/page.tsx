import { LoginForm } from '@/components/auth/login-form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, FilePlus } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 bg-background">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <BrainCircuit className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">ClusterWise Insights</CardTitle>
            <CardDescription>Cluster HM Admin Login</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
          <Separator className="my-4" />
          <CardFooter className="flex-col gap-4">
             <p className="text-sm text-center text-muted-foreground">Or, if you are an inspecting officer:</p>
            <Button variant="outline" className="w-full" asChild>
                <Link href="/inspection/new">
                    <FilePlus />
                    Start Filling Inspection Proforma
                </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
