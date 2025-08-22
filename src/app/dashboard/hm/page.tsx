
'use client';

import React, { Suspense } from 'react';
import { Header } from '@/components/dashboard/header';
import { ClusterReport } from '@/components/hm/cluster-report';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import type { School } from '@/lib/mock-data';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useSearchParams } from 'next/navigation';

// Function to map a form record (from the new 'forms' table) to the School type
const mapFormToSchool = (form: any): School => {
  const inspection = form.data; // The form data is now in a 'data' JSONB column

  const academicPerformance =
    (inspection.teacherPerformance +
      inspection.studentPerformance) *
    10;
  const infrastructureScore = inspection.infrastructure * 20;

  let status: 'Healthy' | 'Warning' | 'Critical' = 'Healthy';
  const overallScore = (academicPerformance + infrastructureScore) / 2;
  if (overallScore < 65) {
    status = 'Critical';
  } else if (overallScore < 80) {
    status = 'Warning';
  }

  return {
    id: form.id,
    name: inspection.schoolName,
    status: status,
    academicPerformance: academicPerformance,
    studentTeacherRatio: inspection.teachersWorking > 0 ? Math.round(inspection.studentsPresent / inspection.teachersWorking) : 0,
    infrastructureScore: infrastructureScore,
    facultyCount: inspection.teachersWorking,
    description: `Inspection from ${new Date(form.created_at).toLocaleDateString()}`,
    visitingOfficer: {
      name: inspection.inspectingOfficerName,
      designation: 'Inspecting Officer',
      mobileNo: inspection.inspectingOfficerPhoneNumber,
      employeeId: inspection.inspectingOfficerEmployeeId,
      visitTime: new Date(form.created_at).toLocaleString(),
    },
    teacherStats: {
      sanctioned: 0, // Not in form
      working: inspection.teachersWorking,
      present: inspection.teachersPresent,
      inTime: 0, // Not in form
      late: 0, // Not in form
      onLeave: inspection.teachersWorking - inspection.teachersPresent,
      leaveApproved: 'N/A',
      onDuty: inspection.teachersPresent,
      absent: 0,
      lateMoreThan3Days: 0,
      leftEarly: 0,
      leavePercentage: inspection.availedLeavesPercentage,
    },
    teachers: [], // This would require a separate table or a JSONB field
    studentStats: {
      total: inspection.studentsPresent,
      byClass: [], // This would require more complex data structure
      attendancePercentage: inspection.studentsPresent > 0 ? Math.round((inspection.studentsAttended / inspection.studentsPresent) * 100) : 0,
      mdmOptedPercentage: inspection.mdmOptedPercentage,
      distributedItems: { egg: 0, chikki: 0, ragiJawa: 0 },
      lowAttendance: inspection.lessThan75Attendance,
      ineligibleForBenefit: inspection.thallikiVandanamNotReceived,
      absentFor30Days: inspection.absentFor30Days,
      kitSuppliedPercentage: inspection.studentsPresent > 0 ? Math.round((inspection.studentKitSupplied / inspection.studentsPresent) * 100) : 0,
      kitNotDistributedReason: inspection.reasonForNoKit,
      noKitPercentage: inspection.studentsPresent > 0 ? Math.round((inspection.noKitSupplied / inspection.studentsPresent) * 100) : 0,
    },
    academics: {
      awareOfCalendar: inspection.academicCalendarAware === 'Yes',
      syllabusCovered: inspection.syllabusCovered === 'Yes',
      workbooksCorrected: inspection.workbooksCorrected === 'Yes',
      tarlTrained: inspection.tarlTrained,
      assessmentsOnSchedule: inspection.assessmentsOnSchedule === 'Yes',
      scriptsEvaluated: inspection.scriptsEvaluated === 'Yes',
      marksPostedPercentage: inspection.marksPostedPercentage,
      remedialPlanned: inspection.remedialPlanned === 'Yes',
    },
    tabs: {
      missedTeacherIds: inspection.teachersWithoutTabs,
      studentsWithoutTabs: inspection.studentsWithoutTabs,
      awareOfEContent: inspection.eContentAware === 'Yes',
      allTrained: inspection.allTrained === 'Yes',
    },
    schoolAdministration: {
      staffMeetings: inspection.staffMeetings === 'Yes',
      academicDiscussionInMinutes: inspection.academicsInMinutes === 'Yes',
      parentMeetings: inspection.parentMeetings,
      timetablesPrepared: inspection.timetablesPrepared === 'Yes',
      hmAwareOfLogin: inspection.hmAwareOfLogin === 'Yes',
      hmAwareOfLeaveApproval: inspection.hmAwareOfLeaveApproval === 'Yes',
      classWithoutTeacher: inspection.classWithoutTeacher === 'Yes',
      hmAwareOfSmf: inspection.hmAwareOfSmf === 'Yes',
      hmAwareOfRhythmsApp: inspection.hmAwareOfRhythmsApp === 'Yes',
      toiletsMaintained: inspection.toiletsMaintained === 'Yes',
    },
    infrastructure: {
      criticalIndicators: 0, // Not in form
      girlsToilets: inspection.girlsToilets,
      electricityMeters: inspection.electricityMeters,
      drinkingWaterSystems: inspection.drinkingWaterSystems,
      classrooms: inspection.classrooms,
      buildings: inspection.buildings,
    },
    overallObservation: {
      rating: '', // Not in form
      teacherPerformance: inspection.teacherPerformance,
      studentPerformance: inspection.studentPerformance,
      schoolAdministration: inspection.schoolAdministration,
      infrastructure: inspection.infrastructure,
      visitNote: inspection.overallVisitNote,
    },
  };
};

function HMDashboardPageComponent() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  // We get clusterId from URL for display, but the query is secured by RLS
  const clusterIdForDisplay = searchParams.get('clusterId'); 

  useEffect(() => {
    const fetchForms = async () => {
      // The RLS policy handles security, so we don't need to filter by clusterId in the client.
      // Supabase will only return rows that the logged-in user is allowed to see based on their auth.uid()
      // and the mapping in the user_metadata table.
      
      try {
        setLoading(true);
        setError(null);
        
        // This simple query now securely fetches data for the logged-in HM
        const { data, error } = await supabase
          .from('forms')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          const mappedSchools = data.map(mapFormToSchool);
          setSchools(mappedSchools);
        }
      } catch (e: any) {
        setError(e.message);
        console.error('Error fetching forms:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchForms();
  }, []); // Dependency array is empty as the query relies on the user's auth state

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p>Loading school data for Cluster {clusterIdForDisplay}...</p>
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertTitle>Error Fetching Data</AlertTitle>
          <AlertDescription>
            Could not fetch inspection data from the database. Please ensure you are logged in, your RLS policies are correct, and the user has a linked cluster_id in the user_metadata table.
            <p className="mt-2 text-xs font-mono bg-destructive-foreground/10 p-2 rounded-md">{error}</p>
          </AlertDescription>
        </Alert>
      );
    }
    
    if (schools.length === 0) {
       return (
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold">No Reports Found</h2>
          <p className="text-muted-foreground mt-2">There are no inspection reports for Cluster ID: {clusterIdForDisplay} yet.</p>
        </div>
      );
    }

    return <ClusterReport schools={schools} showGenerateReportButton={true} />;
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default function HMDashboardPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HMDashboardPageComponent />
        </Suspense>
    )
}
