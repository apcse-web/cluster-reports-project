export interface Cluster {
  id: string;
  name: string;
  status: 'Healthy' | 'Warning' | 'Critical';
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  nodes: number;
  description: string;
}

export const mockClusters: Cluster[] = [
  {
    id: 'cluster-1',
    name: 'Production-West-A',
    status: 'Healthy',
    cpuUsage: 45,
    memoryUsage: 60,
    storageUsage: 75,
    nodes: 10,
    description: 'Main production cluster for West US region, serving primary traffic.',
  },
  {
    id: 'cluster-2',
    name: 'Staging-East-B',
    status: 'Warning',
    cpuUsage: 88,
    memoryUsage: 75,
    storageUsage: 60,
    nodes: 5,
    description: 'Staging environment for testing new features before deploying to production in East US.',
  },
  {
    id: 'cluster-3',
    name: 'Analytics-EU-Central',
    status: 'Healthy',
    cpuUsage: 65,
    memoryUsage: 80,
    storageUsage: 85,
    nodes: 8,
    description: 'Cluster dedicated to running data analytics and machine learning workloads in Europe.',
  },
  {
    id: 'cluster-4',
    name: 'Dev-Internal-Tools',
    status: 'Critical',
    cpuUsage: 95,
    memoryUsage: 92,
    storageUsage: 98,
    nodes: 3,
    description: 'Development cluster for internal tooling. Experiencing high load and needs immediate attention.',
  },
];
