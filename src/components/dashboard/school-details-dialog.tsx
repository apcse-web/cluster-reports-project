
"use client";

import type { School } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';
import { CheckCircle2, XCircle, MinusCircle } from 'lucide-react';

interface SchoolDetailsDialogProps {
  school: School;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const DetailItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between py-2 border-b border-border/50">
    <dt className="text-sm text-muted-foreground">{label}</dt>
    <dd className="text-sm font-medium text-right">{value}</dd>
  </div>
);

const BooleanIcon = ({ value }: { value: boolean }) => 
  value ? <CheckCircle2 className="h-5 w-5 text-green-500 inline-block" /> : <XCircle className="h-5 w-5 text-red-500 inline-block" />;


const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-semibold mt-6 mb-2 text-primary">{children}</h3>
);

export function SchoolDetailsDialog({ school, isOpen, onOpenChange }: SchoolDetailsDialogProps) {
  const { visitingOfficer, teacherStats, teachers, studentStats, academics, tabs, schoolAdministration, infrastructure, overallObservation } = school;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{school.name}</DialogTitle>
          <DialogDescription>{school.description}</DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <SectionTitle>Visiting Officer</SectionTitle>
              <dl>
                <DetailItem label="Name" value={visitingOfficer.name} />
                <DetailItem label="Employee ID" value={visitingOfficer.employeeId} />
                <DetailItem label="Designation" value={visitingOfficer.designation} />
                <DetailItem label="Mobile No." value={visitingOfficer.mobileNo} />
                <DetailItem label="Visit Time" value={visitingOfficer.visitTime} />
              </dl>

              <SectionTitle>Teacher Stats</SectionTitle>
              <dl>
                <DetailItem label="Sanctioned Posts" value={teacherStats.sanctioned} />
                <DetailItem label="Working" value={teacherStats.working} />
                <DetailItem label="Present" value={teacherStats.present} />
                <DetailItem label="In Time" value={teacherStats.inTime} />
                <DetailItem label="Late" value={teacherStats.late} />
                <DetailItem label="On Leave" value={teacherStats.onLeave} />
                <DetailItem label="Leave %" value={`${teacherStats.leavePercentage}%`} />
                <DetailItem label="Absent" value={teacherStats.absent} />
              </dl>

              <SectionTitle>Academics</SectionTitle>
               <dl>
                <DetailItem label="Aware of Calendar" value={<BooleanIcon value={academics.awareOfCalendar} />} />
                <DetailItem label="Syllabus Covered" value={<BooleanIcon value={academics.syllabusCovered} />} />
                <DetailItem label="Workbooks Corrected" value={<BooleanIcon value={academics.workbooksCorrected} />} />
                <DetailItem label="Assessments on Schedule" value={<BooleanIcon value={academics.assessmentsOnSchedule} />} />
                <DetailItem label="Remedial Planned" value={<BooleanIcon value={academics.remedialPlanned} />} />
                <DetailItem label="CCE Marks Posted" value={`${academics.marksPostedPercentage}%`} />
              </dl>

              <SectionTitle>School Administration</SectionTitle>
              <dl>
                <DetailItem label="Staff Meetings" value={<BooleanIcon value={schoolAdministration.staffMeetings} />} />
                <DetailItem label="Parent Meetings" value={schoolAdministration.parentMeetings} />
                <DetailItem label="Timetables Prepared" value={<BooleanIcon value={schoolAdministration.timetablesPrepared} />} />
                <DetailItem label="Toilets Maintained" value={<BooleanIcon value={schoolAdministration.toiletsMaintained} />} />
              </dl>
            </div>

            <div>
              <SectionTitle>Student Stats</SectionTitle>
              <dl>
                <DetailItem label="Total Students" value={studentStats.total} />
                {studentStats.byClass.map(c => <DetailItem key={c.name} label={`Class ${c.name}`} value={c.count} />)}
                <DetailItem label="Attendance" value={`${studentStats.attendancePercentage}%`} />
                <DetailItem label="MDM Opted" value={`${studentStats.mdmOptedPercentage}%`} />
                <DetailItem label="Absent >30 days" value={studentStats.absentFor30Days} />
                <DetailItem label="Student Kit Supplied" value={`${studentStats.kitSuppliedPercentage}%`} />
                {studentStats.kitSuppliedPercentage < 100 && <DetailItem label="Reason for no kit" value={studentStats.kitNotDistributedReason} />}
              </dl>
              
               <SectionTitle>Teacher Details</SectionTitle>
              <div className="space-y-2">
                {teachers.map(t => (
                  <div key={t.id} className="p-2 border rounded-md text-sm">
                    <p className="font-semibold">{t.name} ({t.id})</p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>Practicing Lesson Plan: <BooleanIcon value={t.practicingLessonPlan} /></span>
                      <span>Has Tab: <BooleanIcon value={t.hasTab} /></span>
                    </div>
                  </div>
                ))}
              </div>

               <SectionTitle>Infrastructure</SectionTitle>
              <dl>
                <DetailItem label="Critical Indicators" value={infrastructure.criticalIndicators} />
                <DetailItem label="Girls Toilets" value={infrastructure.girlsToilets} />
                <DetailItem label="Classrooms" value={infrastructure.classrooms} />
                <DetailItem label="Buildings" value={infrastructure.buildings} />
              </dl>

            </div>
          </div>
          
          <Separator className="my-6" />

          <SectionTitle>Overall Observation</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-card rounded-lg">
              <p className="text-sm text-muted-foreground">Teacher Perf.</p>
              <p className="text-xl font-bold">{overallObservation.teacherPerformance}/5</p>
            </div>
            <div className="p-3 bg-card rounded-lg">
              <p className="text-sm text-muted-foreground">Student Perf.</p>
              <p className="text-xl font-bold">{overallObservation.studentPerformance}/5</p>
            </div>
             <div className="p-3 bg-card rounded-lg">
              <p className="text-sm text-muted-foreground">Admin</p>
              <p className="text-xl font-bold">{overallObservation.schoolAdministration}/5</p>
            </div>
             <div className="p-3 bg-card rounded-lg">
              <p className="text-sm text-muted-foreground">Infrastructure</p>
              <p className="text-xl font-bold">{overallObservation.infrastructure}/5</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-card rounded-lg">
             <p className="text-sm text-muted-foreground">Visit Note</p>
             <p className="font-semibold">{overallObservation.visitNote}</p>
          </div>


        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
