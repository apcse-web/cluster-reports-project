import { InspectionForm } from '@/components/inspection/inspection-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileHeart } from 'lucide-react';


export default function NewInspectionPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
      <main className="w-full max-w-5xl">
        <Card className="shadow-2xl">
            <CardHeader className="text-center">
                 <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <FileHeart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl">School Inspection Proforma</CardTitle>
                <CardDescription>Fill out the details below to submit a new school inspection report.</CardDescription>
            </CardHeader>
            <CardContent>
                <InspectionForm />
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
