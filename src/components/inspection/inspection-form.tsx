
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  inspectingOfficerName: z.string().min(1, 'Officer name is required'),
  inspectingOfficerEmployeeId: z.string().min(1, 'Employee ID is required'),
  inspectingOfficerPhoneNumber: z.string().min(1, 'Phone number is required'),
  schoolUdseCode: z.string().min(1, 'School UDISE code is required'),
  schoolName: z.string().min(1, 'School name is required'),
  teachersPresent: z.coerce.number().min(0, 'Must be a positive number'),
  teachersWorking: z.coerce.number().min(0, 'Must be a positive number'),
  availedLeavesPercentage: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  studentsPresent: z.coerce.number().min(0, 'Must be a positive number'),
  studentsAttended: z.coerce.number().min(0, 'Must be a positive number'),
  mdmOptedPercentage: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  lessThan75Attendance: z.coerce.number().min(0, 'Must be a positive number'),
  thallikiVandanamNotReceived: z.coerce.number().min(0, 'Must be a positive number'),
  absentFor30Days: z.coerce.number().min(0, 'Must be a positive number'),
  studentKitSupplied: z.coerce.number().min(0, 'Must be a positive number'),
  reasonForNoKit: z.string().optional(),
  noKitSupplied: z.coerce.number().min(0, 'Must be a positive number'),
  teachersNotPracticingLessonPlan: z.string().optional(),
  academicCalendarAware: z.enum(['Yes', 'No']),
  syllabusCovered: z.enum(['Yes', 'No']),
  workbooksCorrected: z.enum(['Yes', 'No']),
  tarlTrained: z.enum(['Yes, Practicing', 'Yes, Not Practicing', 'No']),
  assessmentsOnSchedule: z.enum(['Yes', 'No']),
  scriptsEvaluated: z.enum(['Yes', 'No']),
  marksPostedPercentage: z.coerce.number().min(0).max(100),
  remedialPlanned: z.enum(['Yes', 'No']),
  teachersWithoutTabs: z.string().optional(),
  studentsWithoutTabs: z.coerce.number().min(0),
  eContentAware: z.enum(['Yes', 'No']),
  allTrained: z.enum(['Yes', 'No']),
  staffMeetings: z.enum(['Yes', 'No']),
  academicsInMinutes: z.enum(['Yes', 'No']),
  parentMeetings: z.enum(['Yes, Minutes Recorded', 'Yes, Not Recorded', 'No']),
  timetablesPrepared: z.enum(['Yes', 'No']),
  hmAwareOfLogin: z.enum(['Yes', 'No']),
  hmAwareOfLeaveApproval: z.enum(['Yes', 'No']),
  classWithoutTeacher: z.enum(['Yes', 'No']),
  hmAwareOfSmf: z.enum(['Yes', 'No']),
  hmAwareOfRhythmsApp: z.enum(['Yes', 'No']),
  toiletsMaintained: z.enum(['Yes', 'No']),
  girlsToilets: z.coerce.number().min(0),
  electricityMeters: z.coerce.number().min(0),
  drinkingWaterSystems: z.coerce.number().min(0),
  classrooms: z.coerce.number().min(0),
  buildings: z.coerce.number().min(0),
  teacherPerformance: z.coerce.number().min(1).max(5),
  studentPerformance: z.coerce.number().min(1).max(5),
  schoolAdministration: z.coerce.number().min(1).max(5),
  infrastructure: z.coerce.number().min(1).max(5),
  overallVisitNote: z.string().min(1, 'Overall visit note is required'),
});

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Card className="mt-8">
        <CardHeader><CardTitle className='text-xl'>{title}</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</CardContent>
    </Card>
);

export function InspectionForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        inspectingOfficerName: '',
        inspectingOfficerEmployeeId: '',
        inspectingOfficerPhoneNumber: '',
        schoolUdseCode: '',
        schoolName: '',
        teachersPresent: 0,
        teachersWorking: 0,
        availedLeavesPercentage: 0,
        studentsPresent: 0,
        studentsAttended: 0,
        mdmOptedPercentage: 0,
        lessThan75Attendance: 0,
        thallikiVandanamNotReceived: 0,
        absentFor30Days: 0,
        studentKitSupplied: 0,
        reasonForNoKit: '',
        noKitSupplied: 0,
        teachersNotPracticingLessonPlan: '',
        marksPostedPercentage: 0,
        teachersWithoutTabs: '',
        studentsWithoutTabs: 0,
        girlsToilets: 0,
        electricityMeters: 0,
        drinkingWaterSystems: 0,
        classrooms: 0,
        buildings: 0,
        teacherPerformance: 3,
        studentPerformance: 3,
        schoolAdministration: 3,
        infrastructure: 3,
        overallVisitNote: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // 1. Look up the cluster_id from the 'schools' table
      const udiseCodeToFind = values.schoolUdseCode.trim();
      const { data: schoolData, error: schoolError } = await supabase
        .from('schools')
        .select('cluster_id')
        .eq('udise', udiseCodeToFind)
        .single();


      if (schoolError) {
        console.error('Supabase query error:', schoolError);
        throw new Error(`A database error occurred while fetching school data: ${schoolError.message}. Check RLS policies.`);
      }

      if (!schoolData) {
        throw new Error(`Could not find a cluster ID for UDISE code '${udiseCodeToFind}'. Please ensure the code is correct and exists in the 'schools' table. It might also be a permissions issue.`);
      }

      const clusterId = schoolData.cluster_id;

      // 2. Prepare the data for the 'forms' table
      const formSubmissionData = {
        udise: udiseCodeToFind,
        cluster_id: clusterId,
        // The 'submitted_by' field will be set by the database based on the authenticated user
        data: values, // Store the entire form content in the JSONB column
      };

      // 3. Insert the new form record
      const { error: formError } = await supabase
        .from('forms')
        .insert(formSubmissionData);

      if (formError) {
        throw formError;
      }
      
      toast({
        title: "Form Submitted",
        description: "Your inspection proforma has been saved successfully.",
      });

      router.push('/inspection/success');

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: `An error occurred: ${error.message}`,
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
        <Section title="Officer Information">
            <FormField control={form.control} name="inspectingOfficerName" render={({ field }) => (
                <FormItem><FormLabel>Officer Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="inspectingOfficerEmployeeId" render={({ field }) => (
                <FormItem><FormLabel>Employee ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="inspectingOfficerPhoneNumber" render={({ field }) => (
                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Section title="Basic School Information">
            <FormField control={form.control} name="schoolUdseCode" render={({ field }) => (
                <FormItem><FormLabel>School UDISE Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="schoolName" render={({ field }) => (
                <FormItem><FormLabel>School Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Section title="Teacher & Student Statistics">
            <FormField control={form.control} name="teachersPresent" render={({ field }) => (
                <FormItem><FormLabel>Teachers Present</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="teachersWorking" render={({ field }) => (
                <FormItem><FormLabel>Teachers Working</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="availedLeavesPercentage" render={({ field }) => (
                <FormItem><FormLabel>% of Availed Leaves</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="studentsPresent" render={({ field }) => (
                <FormItem><FormLabel>Total Students in School</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="studentsAttended" render={({ field }) => (
                <FormItem><FormLabel>Students Attended Today</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="mdmOptedPercentage" render={({ field }) => (
                <FormItem><FormLabel>% of Students Opted for MDM</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="lessThan75Attendance" render={({ field }) => (
                <FormItem><FormLabel>Students with &lt;75% Attendance</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="thallikiVandanamNotReceived" render={({ field }) => (
                <FormItem><FormLabel>Students Eligible for Thalliki Vandanam but Not Received</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="absentFor30Days" render={({ field }) => (
                <FormItem><FormLabel>Students Absent for Last 30 Days</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>
        
        <Section title="Student Kit">
            <FormField control={form.control} name="studentKitSupplied" render={({ field }) => (
                <FormItem><FormLabel>No. of Students Supplied with Kit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="noKitSupplied" render={({ field }) => (
                <FormItem><FormLabel>No. of Students with No Kit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="reasonForNoKit" render={({ field }) => (
                <FormItem className="md:col-span-2"><FormLabel>Reason for not distributing kit to all students</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Section title="Academics">
            <FormField control={form.control} name="teachersNotPracticingLessonPlan" render={({ field }) => (
                <FormItem className="md:col-span-2"><FormLabel>Teachers not practicing SCERT lesson plan (LFE)</FormLabel><FormControl><Textarea placeholder="Enter names of teachers..." {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="academicCalendarAware" render={({ field }) => (
                <FormItem><FormLabel>HM and Teachers aware of Academic Calendar?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="syllabusCovered" render={({ field }) => (
                <FormItem><FormLabel>Syllabus covered as per calendar?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="workbooksCorrected" render={({ field }) => (
                <FormItem><FormLabel>Workbooks/Notebooks corrected?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="tarlTrained" render={({ field }) => (
                <FormItem><FormLabel>Teachers trained for TaRL, LIP, etc.?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes, Practicing" /></FormControl><FormLabel className="font-normal">Yes, Practicing in class room</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes, Not Practicing" /></FormControl><FormLabel className="font-normal">Yes, But Not Practicing</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="assessmentsOnSchedule" render={({ field }) => (
                <FormItem><FormLabel>Assessments conducted on schedule?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="scriptsEvaluated" render={({ field }) => (
                <FormItem><FormLabel>Answer scripts evaluated?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="marksPostedPercentage" render={({ field }) => (
                <FormItem><FormLabel>% of CCE marks posted online</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="remedialPlanned" render={({ field }) => (
                <FormItem><FormLabel>Remedial teaching planned for slow learners?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Section title="Digital Infrastructure (Tabs)">
             <FormField control={form.control} name="teachersWithoutTabs" render={({ field }) => (
                <FormItem><FormLabel>Teachers (Class VIII) not provided with Tabs</FormLabel><FormControl><Textarea placeholder="Enter names of teachers..." {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="studentsWithoutTabs" render={({ field }) => (
                <FormItem><FormLabel>No. of students not provided with Tabs</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="eContentAware" render={({ field }) => (
                <FormItem><FormLabel>Teachers aware of e-content and tab operation?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="allTrained" render={({ field }) => (
                <FormItem><FormLabel>All teachers undergone government training?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>
        
        <Section title="School Administration">
            <FormField control={form.control} name="staffMeetings" render={({ field }) => (
                <FormItem><FormLabel>Staff meetings conducted and recorded?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="academicsInMinutes" render={({ field }) => (
                <FormItem><FormLabel>Student academics discussed in minutes?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="parentMeetings" render={({ field }) => (
                <FormItem><FormLabel>Parent Committee meetings conducted?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes, Minutes Recorded" /></FormControl><FormLabel className="font-normal">Yes, Minutes Recorded</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes, Not Recorded" /></FormControl><FormLabel className="font-normal">Yes, Minutes Not Recorded</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="timetablesPrepared" render={({ field }) => (
                <FormItem><FormLabel>Class/teacher timetables prepared?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="hmAwareOfLogin" render={({ field }) => (
                <FormItem><FormLabel>HM aware of cse.ap.gov.in login?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="hmAwareOfLeaveApproval" render={({ field }) => (
                <FormItem><FormLabel>HM aware of leave approval app?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="classWithoutTeacher" render={({ field }) => (
                <FormItem><FormLabel>Any class without a teacher at visit time?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="hmAwareOfSmf" render={({ field }) => (
                <FormItem><FormLabel>HM aware of SMF and raising tickets?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="hmAwareOfRhythmsApp" render={({ field }) => (
                <FormItem><FormLabel>HM aware of Consistent Rhythms App?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="toiletsMaintained" render={({ field }) => (
                <FormItem><FormLabel>Toilets well maintained?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>
        
        <Section title="Infrastructure Facilities">
            <FormField control={form.control} name="girlsToilets" render={({ field }) => (
                <FormItem><FormLabel>No. of Girls Toilets</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="electricityMeters" render={({ field }) => (
                <FormItem><FormLabel>No. of Electricity Meters</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="drinkingWaterSystems" render={({ field }) => (
                <FormItem><FormLabel>No. of Drinking Water Systems</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="classrooms" render={({ field }) => (
                <FormItem><FormLabel>No. of Classrooms</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="buildings" render={({ field }) => (
                <FormItem><FormLabel>No. of Buildings</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Section title="Overall Observation (1=Poor, 5=Excellent)">
            <FormField control={form.control} name="teacherPerformance" render={({ field }) => (
                <FormItem><FormLabel>Teacher Performance</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="studentPerformance" render={({ field }) => (
                <FormItem><FormLabel>Student Performance</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="schoolAdministration" render={({ field }) => (
                <FormItem><FormLabel>School Administration</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="infrastructure" render={({ field }) => (
                <FormItem><FormLabel>Infrastructure</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="overallVisitNote" render={({ field }) => (
                <FormItem className="md:col-span-2"><FormLabel>Overall Visit Note</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
        </Section>

        <Button type="submit" className="w-full text-lg py-6" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Inspection Proforma
        </Button>
      </form>
    </Form>
  );
}
