"use client";

import type { School } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, FileText, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { generateSchoolReport, type GenerateSchoolReportOutput } from '@/ai/flows/generate-meeting-report';

interface AiInsightsProps {
  schools: School[];
}

export function AiInsights({ schools }: AiInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<GenerateSchoolReportOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setLoading(true);
    setError(null);
    setReport(null);
    try {
      const schoolDataString = JSON.stringify(schools, null, 2);
      const result = await generateSchoolReport({ schoolData: schoolDataString });
      setReport(result);
    } catch (e) {
      setError('Failed to generate report. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Lightbulb className="h-5 w-5 text-primary" />
          AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Get a comprehensive summary and actionable recommendations for all your allotted schools.
        </p>
        <Button onClick={handleGenerateReport} disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : 'Generate Full Report'}
        </Button>
        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        {report && (
          <div className="mt-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2"><FileText className="h-4 w-4" /> Summary Report</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report.report}</p>
            </div>
            <Separator />
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2"><Lightbulb className="h-4 w-4" /> Recommendations</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{report.recommendations}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
