"use client";

import type { Cluster } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Cpu, MemoryStick, Database, Server, Lightbulb, FileText, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { generateMeetingReport, type GenerateMeetingReportOutput } from '@/ai/flows/generate-meeting-report';

interface ClusterDetailsDialogProps {
  cluster: Cluster | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusVariantMap: Record<Cluster['status'], 'default' | 'secondary' | 'destructive'> = {
  Healthy: 'default',
  Warning: 'secondary',
  Critical: 'destructive',
};

function ReportGenerator({ cluster }: { cluster: Cluster }) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<GenerateMeetingReportOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setLoading(true);
    setError(null);
    setReport(null);
    try {
      const clusterDataString = JSON.stringify(cluster, null, 2);
      const result = await generateMeetingReport({ clusterData: clusterDataString });
      setReport(result);
    } catch (e) {
      setError('Failed to generate report. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Lightbulb className="h-5 w-5 text-primary" />
          AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGenerateReport} disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : 'Generate Meeting Report'}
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

export function ClusterDetailsDialog({ cluster, isOpen, onOpenChange }: ClusterDetailsDialogProps) {
  if (!cluster) return null;

  const badgeVariant = statusVariantMap[cluster.status] ?? 'default';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="space-y-6 p-6">
            <DialogHeader>
              <div className="flex justify-between items-start">
                <DialogTitle className="text-2xl font-headline">{cluster.name}</DialogTitle>
                <Badge variant={badgeVariant}>{cluster.status}</Badge>
              </div>
              <DialogDescription>{cluster.description}</DialogDescription>
            </DialogHeader>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Cpu className="h-4 w-4" /> CPU Usage</span>
                    <span>{cluster.cpuUsage}%</span>
                  </div>
                  <Progress value={cluster.cpuUsage} aria-label={`CPU usage ${cluster.cpuUsage}%`} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><MemoryStick className="h-4 w-4" /> Memory Usage</span>
                    <span>{cluster.memoryUsage}%</span>
                  </div>
                  <Progress value={cluster.memoryUsage} aria-label={`Memory usage ${cluster.memoryUsage}%`}/>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Database className="h-4 w-4" /> Storage Usage</span>
                    <span>{cluster.storageUsage}%</span>
                  </div>
                  <Progress value={cluster.storageUsage} aria-label={`Storage usage ${cluster.storageUsage}%`}/>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Server className="h-4 w-4" /> Nodes</span>
                    <span className="font-medium text-foreground">{cluster.nodes}</span>
                </div>
              </CardContent>
            </Card>

            <ReportGenerator cluster={cluster} />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
