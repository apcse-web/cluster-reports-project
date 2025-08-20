import { Header } from '@/components/dashboard/header';
import { InspectionForm } from '@/components/inspection/inspection-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function NewInspectionPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-start p-4 pt-8 md:p-8">
        <div className="w-full max-w-4xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-headline">Inspection Proforma</CardTitle>
              <CardDescription>Fill out the details below based on your school visit.</CardDescription>
            </CardHeader>
            <CardContent>
              <InspectionForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
