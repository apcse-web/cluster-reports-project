"use client";

import type { School } from '@/lib/mock-data';
import { SchoolCard } from './school-card';
import { useEffect, useState } from 'react';

interface SchoolKanbanBoardProps {
  schools: School[];
}

export function SchoolKanbanBoard({ schools: initialSchools }: SchoolKanbanBoardProps) {
    const [schools, setSchools] = useState(initialSchools);

    useEffect(() => {
        const newSchoolData = sessionStorage.getItem('newSchool');
        if (newSchoolData) {
            const newSchool = JSON.parse(newSchoolData);
            setSchools(prevSchools => {
                // Avoid adding duplicates if user refreshes
                if (prevSchools.find(s => s.id === newSchool.id)) {
                    return prevSchools;
                }
                const updatedSchools = [...prevSchools, newSchool];
                // Clean up session storage
                sessionStorage.removeItem('newSchool');
                return updatedSchools;
            });
        }
    }, []);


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
