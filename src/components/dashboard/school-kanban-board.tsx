"use client";

import type { School } from '@/lib/mock-data';
import { SchoolCard } from './school-card';

interface SchoolKanbanBoardProps {
  schools: School[];
}

export function SchoolKanbanBoard({ schools }: SchoolKanbanBoardProps) {
  return (
    <>
      <div className="rounded-lg border bg-card/80 p-4 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold font-headline">Allotted Schools</h2>
        <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      </div>
    </>
  );
}
