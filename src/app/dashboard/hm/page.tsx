
'use client';

import { Header } from '@/components/dashboard/header';
import { ClusterReport } from '@/components/hm/cluster-report';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import type { School } from '@/lib/mock-data';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Function to map database records to the School type
// This is a simplified mapping and might need adjustments based on your logic
const mapInspectionToSchool = (inspection: any): School => {
  const academicPerformance =
    (inspection.teacher_performance +
      inspection.student_performance) *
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
    id: inspection.id,
    name: inspection.school_name,
    status: status,
    academicPerformance: academicPerformance,
    studentTeacherRatio: inspection.teachers_working > 0 ? Math.round(inspection.students_present / inspection.teachers_working) : 0,
    infrastructureScore: infrastructureScore,
    facultyCount: inspection.teachers_working,
    description: `Inspection from ${new Date(inspection.created_at).toLocaleDateString()}`,
    visitingOfficer: {
      name: inspection.inspecting_officer_name,
      designation: 'Inspecting Officer',
      mobileNo: inspection.inspecting_officer_phone_number,
      employeeId: inspection.inspecting_officer_employee_id,
      visitTime: new Date(inspection.created_at).toLocaleString(),
    },
    teacherStats: {
      sanctioned: 0, // Not in form
      working: inspection.teachers_working,
      present: inspection.teachers_present,
      inTime: 0, // Not in form
      late: 0, // Not in form
      onLeave: inspection.teachers_working - inspection.teachers_present,
      leaveApproved: 'N/A',
      onDuty: inspection.teachers_present,
      absent: 0,
      lateMoreThan3Days: 0,
      leftEarly: 0,
      leavePercentage: inspection.availed_leaves_percentage,
    },
    teachers: [], // This would require a separate table or a JSONB field
    studentStats: {
      total: inspection.students_present,
      byClass: [], // This would require more complex data structure
      attendancePercentage: inspection.students_present > 0 ? Math.round((inspection.students_attended / inspection.students_present) * 100) : 0,
      mdmOptedPercentage: inspection.mdm_opted_percentage,
      distributedItems: { egg: 0, chikki: 0, ragiJawa: 0 },
      lowAttendance: inspection.less_than_75_attendance,
      ineligibleForBenefit: inspection.thalliki_vandanam_not_received,
      absentFor30Days: inspection.absent_for_30_days,
      kitSuppliedPercentage: inspection.students_present > 0 ? Math.round((inspection.student_kit_supplied / inspection.students_present) * 100) : 0,
      kitNotDistributedReason: inspection.reason_for_no_kit,
      noKitPercentage: inspection.students_present > 0 ? Math.round((inspection.no_kit_supplied / inspection.students_present) * 100) : 0,
    },
    academics: {
      awareOfCalendar: inspection.academic_calendar_aware === 'Yes',
      syllabusCovered: inspection.syllabus_covered === 'Yes',
      workbooksCorrected: inspection.workbooks_corrected === 'Yes',
      tarlTrained: inspection.tarl_trained,
      assessmentsOnSchedule: inspection.assessments_on_schedule === 'Yes',
      scriptsEvaluated: inspection.scripts_evaluated === 'Yes',
      marksPostedPercentage: inspection.marks_posted_percentage,
      remedialPlanned: inspection.remedial_planned === 'Yes',
    },
    tabs: {
      missedTeacherIds: inspection.teachers_without_tabs,
      studentsWithoutTabs: inspection.students_without_tabs,
      awareOfEContent: inspection.e_content_aware === 'Yes',
      allTrained: inspection.all_trained === 'Yes',
    },
    schoolAdministration: {
      staffMeetings: inspection.staff_meetings === 'Yes',
      academicDiscussionInMinutes: inspection.academics_in_minutes === 'Yes',
      parentMeetings: inspection.parent_meetings,
      timetablesPrepared: inspection.timetables_prepared === 'Yes',
      hmAwareOfLogin: inspection.hm_aware_of_login === 'Yes',
      hmAwareOfLeaveApproval: inspection.hm_aware_of_leave_approval === 'Yes',
      classWithoutTeacher: inspection.class_without_teacher === 'Yes',
      hmAwareOfSmf: inspection.hm_aware_of_smf === 'Yes',
      hmAwareOfRhythmsApp: inspection.hm_aware_of_rhythms_app === 'Yes',
      toiletsMaintained: inspection.toilets_maintained === 'Yes',
    },
    infrastructure: {
      criticalIndicators: 0, // Not in form
      girlsToilets: inspection.girls_toilets,
      electricityMeters: inspection.electricity_meters,
      drinkingWaterSystems: inspection.drinking_water_systems,
      classrooms: inspection.classrooms,
      buildings: inspection.buildings,
    },
    overallObservation: {
      rating: '', // Not in form
      teacherPerformance: inspection.teacher_performance,
      studentPerformance: inspection.student_performance,
      schoolAdministration: inspection.school_administration,
      infrastructure: inspection.infrastructure,
      visitNote: inspection.overall_visit_note,
    },
  };
};


export default function HMDashboardPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInspections = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data, error } = await supabase
          .from('inspections')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          const mappedSchools = data.map(mapInspectionToSchool);
          setSchools(mappedSchools);
        }
      } catch (e: any) {
        setError(e.message);
        console.error('Error fetching inspections:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchInspections();
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        {loading && (
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>Loading school data...</p>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error Fetching Data</AlertTitle>
                <AlertDescription>
                Could not fetch inspection data from the database. Please make sure your Supabase credentials are correct and the table is set up.
                <p className="mt-2 text-xs font-mono bg-destructive-foreground/10 p-2 rounded-md">{error}</p>
                </AlertDescription>
            </Alert>
        )}
        {!loading && !error && <ClusterReport schools={schools} showGenerateReportButton={true} />}
      </main>
    </div>
  );
}
