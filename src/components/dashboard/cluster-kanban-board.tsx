"use client";

import type { Cluster } from '@/lib/mock-data';
import { ClusterCard } from './cluster-card';
import { useState } from 'react';
import { ClusterDetailsDialog } from './cluster-details-dialog';

interface ClusterKanbanBoardProps {
  clusters: Cluster[];
}

export function ClusterKanbanBoard({ clusters }: ClusterKanbanBoardProps) {
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null);

  return (
    <>
      <div className="rounded-lg border bg-card/80 p-4 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold font-headline">Allotted Clusters</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clusters.map((cluster) => (
            <ClusterCard key={cluster.id} cluster={cluster} onSelect={() => setSelectedCluster(cluster)} />
          ))}
        </div>
      </div>
      <ClusterDetailsDialog
        cluster={selectedCluster}
        isOpen={!!selectedCluster}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCluster(null);
          }
        }}
      />
    </>
  );
}
