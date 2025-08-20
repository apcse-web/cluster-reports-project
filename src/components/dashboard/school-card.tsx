"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Users, Building, Award } from 'lucide-react';
import type { School } from '@/lib/mock-data';
import { SchoolDetailsDialog } from './school-details-dialog';

interface SchoolCardProps {
  school: School;
}

const statusVariantMap: Record<School['status'], 'default' | 'secondary' | 'destructive'> = {
  Healthy: 'default',
  Warning: 'secondary',
  Critical: 'destructive',
};

export function SchoolCard({ school }: SchoolCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const badgeVariant = statusVariantMap[school.status] ?? 'default';

  return (
    <>
      <Card 
        className="bg-card cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-semibold">{school.name}</CardTitle>
            <Badge variant={badgeVariant}>{school.status}</Badge>
          </div>
          <CardDescription className="flex items-center gap-2 pt-1 text-sm">
            <Users className="h-4 w-4" /> {school.facultyCount} Faculty
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><BookOpen className="h-3 w-3" /> Academic Performance</span>
              <span>{school.academicPerformance}%</span>
            </div>
            <Progress value={school.academicPerformance} aria-label={`Academic Performance ${school.academicPerformance}%`} />
          </div>
          <div className="space-y-1">
             <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Award className="h-3 w-3" /> Student-Teacher Score</span>
              <span>{100 - school.studentTeacherRatio}%</span>
            </div>
            <Progress value={100 - school.studentTeacherRatio} aria-label={`Student-Teacher Score ${100 - school.studentTeacherRatio}%`}/>
          </div>
           <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Building className="h-3 w-3" /> Infrastructure Score</span>
              <span>{school.infrastructureScore}%</span>
            </div>
            <Progress value={school.infrastructureScore} aria-label={`Infrastructure Score ${school.infrastructureScore}%`}/>
          </div>
        </CardContent>
      </Card>
      <SchoolDetailsDialog
        school={school}
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
}
