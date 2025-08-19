"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Cpu, MemoryStick, Server } from 'lucide-react';
import type { Cluster } from '@/lib/mock-data';

interface ClusterCardProps {
  cluster: Cluster;
  onSelect: () => void;
}

const statusVariantMap: Record<Cluster['status'], 'default' | 'secondary' | 'destructive'> = {
  Healthy: 'default',
  Warning: 'secondary',
  Critical: 'destructive',
};

export function ClusterCard({ cluster, onSelect }: ClusterCardProps) {
  const badgeVariant = statusVariantMap[cluster.status] ?? 'default';

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-200 bg-card"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
      aria-label={`View details for ${cluster.name}`}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold">{cluster.name}</CardTitle>
          <Badge variant={badgeVariant}>{cluster.status}</Badge>
        </div>
        <CardDescription className="flex items-center gap-2 pt-1 text-sm">
          <Server className="h-4 w-4" /> {cluster.nodes} Nodes
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Cpu className="h-3 w-3" /> CPU</span>
            <span>{cluster.cpuUsage}%</span>
          </div>
          <Progress value={cluster.cpuUsage} aria-label={`CPU usage ${cluster.cpuUsage}%`} />
        </div>
        <div className="space-y-1">
           <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><MemoryStick className="h-3 w-3" /> Memory</span>
            <span>{cluster.memoryUsage}%</span>
          </div>
          <Progress value={cluster.memoryUsage} aria-label={`Memory usage ${cluster.memoryUsage}%`}/>
        </div>
      </CardContent>
    </Card>
  );
}
