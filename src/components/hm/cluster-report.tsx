
'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { School } from '@/lib/mock-data';
import { SchoolCard } from '../dashboard/school-card';
import { FileText, Loader2, Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateVisualSchoolReport, GenerateVisualSchoolReportOutput } from '@/ai/flows/generate-visual-report';
import { useToast } from '@/hooks/use-toast';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface ClusterReportProps {
  schools: School[];
  showGenerateReportButton?: boolean;
}

export function ClusterReport({ schools, showGenerateReportButton = false }: ClusterReportProps) {
  const { toast } = useToast();
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<GenerateVisualSchoolReportOutput | null>(null);
  const reportContentRef = useRef<HTMLDivElement>(null);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    setGeneratedReport(null);
    setIsReportDialogOpen(true);
    try {
      // We only need to send a subset of the data to the AI
      const minimalSchoolData = schools.map(s => ({
        name: s.name,
        status: s.status,
        academicPerformance: s.academicPerformance,
        infrastructureScore: s.infrastructureScore,
        studentTeacherRatio: s.studentTeacherRatio
      }));
      
      const schoolData = JSON.stringify(minimalSchoolData, null, 2);
      const result = await generateVisualSchoolReport({ schoolData });
      setGeneratedReport(result);
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Report',
        description: 'An unexpected error occurred. Please try again.',
      });
      setIsReportDialogOpen(false);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPdf = async () => {
    const reportElement = reportContentRef.current;
    if (!reportElement) {
      toast({
        variant: 'destructive',
        title: 'Download Error',
        description: 'Could not find the report content to download.',
      });
      return;
    }

    try {
      const canvas = await html2canvas(reportElement, {
         scale: 2, 
         useCORS: true, 
         backgroundColor: null,
         // This ensures charts and other complex elements are rendered properly
         onclone: (document) => {
          // You can add styles here to ensure the PDF looks good
         }
      });

      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('school-cluster-report.pdf');

    } catch (error) {
        console.error("Failed to download PDF", error);
        toast({
            variant: "destructive",
            title: "Download Failed",
            description: "An error occurred while creating the PDF."
        })
    }
  };
  
  const chartConfig = {
      academicPerformance: {
        label: "Academic",
        color: "hsl(var(--chart-1))",
      },
      infrastructureScore: {
        label: "Infrastructure",
        color: "hsl(var(--chart-2))",
      },
    }

  return (
    <>
      <Card className="w-full shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-headline">Cluster Dashboard</CardTitle>
            <CardDescription>Overview of all schools in the cluster.</CardDescription>
          </div>
          {showGenerateReportButton && (
            <Button size="lg" onClick={handleGenerateReport} disabled={isGenerating || schools.length === 0}>
              {isGenerating ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <FileText className="mr-2 h-5 w-5" />
              )}
              Generate Meeting Report
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
        <DialogContent className="max-w-4xl w-full">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Generated School Report</DialogTitle>
            <DialogDescription>
              AI-generated summary, recommendations, and visuals for your upcoming meeting.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh] pr-6">
            <div ref={reportContentRef} className="p-4 bg-background">
              {isGenerating && !generatedReport && (
                <div className="flex flex-col items-center justify-center gap-4 py-16">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-muted-foreground">Generating your report, please wait...</p>
                </div>
              )}
              {generatedReport && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Summary Report</h3>
                    <div className="prose prose-sm max-w-none rounded-md bg-muted p-4">
                      <p>{generatedReport.report}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Key Recommendations</h3>
                    <div className="prose prose-sm max-w-none rounded-md bg-muted p-4">
                      <ul className="list-disc pl-5">
                          {generatedReport.recommendations.split('- ').filter(r => r.trim() !== '').map((rec, i) => (
                              <li key={i} className="mb-2">{rec.trim()}</li>
                          ))}
                      </ul>
                    </div>
                  </div>
                  {generatedReport.chartData && generatedReport.chartData.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-4 text-center">School Performance Comparison</h3>
                      <div className="w-full h-80">
                         <ChartContainer config={chartConfig} className='w-full h-full'>
                            <BarChart accessibilityLayer data={generatedReport.chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                dataKey="name"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.length > 10 ? value.slice(0, 10) + '...' : value}
                                />
                                <YAxis />
                                <Tooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="dot" />}
                                />
                                <Legend />
                                <Bar dataKey="academicPerformance" fill="var(--color-academicPerformance)" radius={4} />
                                <Bar dataKey="infrastructureScore" fill="var(--color-infrastructureScore)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReportDialogOpen(false)}>Close</Button>
            <Button onClick={handleDownloadPdf} disabled={isGenerating || !generatedReport}>
              <Download className="mr-2 h-5 w-5" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
