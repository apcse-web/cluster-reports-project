

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { schoolDetails, type School } from "@/lib/mock-data";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { MinusCircle, PlusCircle } from "lucide-react";

const teacherSchema = z.object({
  id: z.string(),
  name: z.string(),
  practicingLessonPlan: z.boolean(),
  hasTab: z.boolean(),
});

const formSchema = z.object({
  // School & Officer
  schoolName: z.string().min(1, "School name is required."),
  schoolDescription: z.string().min(1, "School description is required."),
  visitingOfficerName: z.string().min(1, "Officer name is required."),
  visitingOfficerDesignation: z.string().min(1, "Designation is required."),
  visitingOfficerEmployeeCode: z.string().min(1, "Employee code is required."),
  visitingOfficerMobileNo: z.string().min(1, "Mobile number is required."),

  // Teacher Stats
  teacherSanctioned: z.coerce.number().min(0),
  teacherWorking: z.coerce.number().min(0),
  teacherPresent: z.coerce.number().min(0),
  teacherInTime: z.coerce.number().min(0),
  teacherLate: z.coerce.number().min(0),
  teacherOnLeave: z.coerce.number().min(0),

  // Student Stats
  studentTotal: z.coerce.number().min(0),
  studentAttendancePercentage: z.coerce.number().min(0).max(100),
  studentMdmOptedPercentage: z.coerce.number().min(0).max(100),
  studentKitSuppliedPercentage: z.coerce.number().min(0).max(100),
  kitNotDistributedReason: z.string().optional(),
  
  // Academics
  awareOfCalendar: z.boolean(),
  syllabusCovered: z.boolean(),
  workbooksCorrected: z.boolean(),
  assessmentsOnSchedule: z.boolean(),
  remedialPlanned: z.boolean(),

  // School Administration
  staffMeetings: z.boolean(),
  parentMeetings: z.string(),
  timetablesPrepared: z.boolean(),
  toiletsMaintained: z.boolean(),

  // Infrastructure
  infraCriticalIndicators: z.coerce.number().min(0),
  infraGirlsToilets: z.coerce.number().min(0),
  infraClassrooms: z.coerce.number().min(0),
  infraBuildings: z.coerce.number().min(0),

  // Overall Observation
  teacherPerformance: z.coerce.number().min(1).max(5),
  studentPerformance: z.coerce.number().min(1).max(5),
  schoolAdministrationScore: z.coerce.number().min(1).max(5),
  infrastructureScore: z.coerce.number().min(1).max(5),
  overallVisitNote: z.string().min(1, "Overall visit note is required."),
  
  // Dynamic fields
  teachers: z.array(teacherSchema),

});

type FormValues = z.infer<typeof formSchema>;

const initialTeachers = [
  { id: '00011836', name: 'TEKKEM RATNAKUMARI', practicingLessonPlan: true, hasTab: false },
  { id: '0739113', name: 'Eamani Siva parvati', practicingLessonPlan: true, hasTab: false },
  { id: '0739211', name: 'Subbarao Thella', practicingLessonPlan: true, hasTab: false },
  { id: '1002255716', name: 'GUNJI CHINA KOTESWARA RAO', practicingLessonPlan: true, hasTab: false },
  { id: '1002256221', name: 'Devathoti Surekha', practicingLessonPlan: true, hasTab: false },
];

export function InspectionForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      schoolName: "MPPS GOPALAPURAM",
      schoolDescription: "A model primary school in the district.",
      visitingOfficerName: "CHILUKURI GOPI",
      visitingOfficerDesignation: "Mandal Education Officer",
      visitingOfficerEmployeeCode: "123456",
      visitingOfficerMobileNo: "9908080789",
      teacherSanctioned: 5,
      teacherWorking: 5,
      teacherPresent: 5,
      teacherInTime: 5,
      teacherLate: 0,
      teacherOnLeave: 0,
      studentTotal: 16,
      studentAttendancePercentage: 50,
      studentMdmOptedPercentage: 50,
      studentKitSuppliedPercentage: 0,
      kitNotDistributedReason: "Kits are supplied but not distributed",
      awareOfCalendar: true,
      syllabusCovered: true,
      workbooksCorrected: true,
      assessmentsOnSchedule: true,
      remedialPlanned: true,
      staffMeetings: true,
      parentMeetings: "Yes, Minutes Recorded",
      timetablesPrepared: true,
      toiletsMaintained: true,
      infraCriticalIndicators: 4,
      infraGirlsToilets: 1,
      infraClassrooms: 4,
      infraBuildings: 2,
      teacherPerformance: 4,
      studentPerformance: 4,
      schoolAdministrationScore: 4,
      infrastructureScore: 4,
      overallVisitNote: "Satisfied",
      teachers: initialTeachers,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "teachers",
  });

  function onSubmit(values: FormValues) {
    try {
      const academicPerformance = ((values.teacherPerformance + values.studentPerformance) / 10) * 100;
      const finalInfrastructureScore = ((values.infrastructureScore) / 5) * 100;

      const newSchool: School = {
        ...schoolDetails,
        id: `school-${Math.random().toString(36).substr(2, 9)}`,
        name: values.schoolName,
        description: values.schoolDescription,
        status: academicPerformance > 75 ? 'Healthy' : academicPerformance > 60 ? 'Warning' : 'Critical',
        academicPerformance: Math.round(academicPerformance),
        studentTeacherRatio: Math.round(values.studentTotal / values.teacherWorking) || 0,
        infrastructureScore: Math.round(finalInfrastructureScore),
        facultyCount: values.teacherWorking,
        visitingOfficer: {
          ...schoolDetails.visitingOfficer,
          name: values.visitingOfficerName,
          designation: values.visitingOfficerDesignation,
          mobileNo: values.visitingOfficerMobileNo,
          visitTime: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
        },
        teacherStats: {
            ...schoolDetails.teacherStats,
            sanctioned: values.teacherSanctioned,
            working: values.teacherWorking,
            present: values.teacherPresent,
            inTime: values.teacherInTime,
            late: values.teacherLate,
            onLeave: values.teacherOnLeave,
        },
        teachers: values.teachers,
        studentStats: {
            ...schoolDetails.studentStats,
            total: values.studentTotal,
            attendancePercentage: values.studentAttendancePercentage,
            mdmOptedPercentage: values.studentMdmOptedPercentage,
            kitSuppliedPercentage: values.studentKitSuppliedPercentage,
            kitNotDistributedReason: values.kitNotDistributedReason || "",
        },
        academics: {
            ...schoolDetails.academics,
            awareOfCalendar: values.awareOfCalendar,
            syllabusCovered: values.syllabusCovered,
            workbooksCorrected: values.workbooksCorrected,
            assessmentsOnSchedule: values.assessmentsOnSchedule,
            remedialPlanned: values.remedialPlanned,
        },
        schoolAdministration: {
            ...schoolDetails.schoolAdministration,
            staffMeetings: values.staffMeetings,
            parentMeetings: values.parentMeetings,
            timetablesPrepared: values.timetablesPrepared,
            toiletsMaintained: values.toiletsMaintained,
        },
        infrastructure: {
            ...schoolDetails.infrastructure,
            criticalIndicators: values.infraCriticalIndicators,
            girlsToilets: values.infraGirlsToilets,
            classrooms: values.infraClassrooms,
            buildings: values.infraBuildings,
        },
        overallObservation: {
            ...schoolDetails.overallObservation,
            teacherPerformance: values.teacherPerformance,
            studentPerformance: values.studentPerformance,
            schoolAdministration: values.schoolAdministrationScore,
            infrastructure: values.infrastructureScore,
            visitNote: values.overallVisitNote,
        }
      };
      
      sessionStorage.setItem('newSchool', JSON.stringify(newSchool));

      toast({
        title: "Proforma Submitted",
        description: `School "${values.schoolName}" has been added. Redirecting to dashboard...`,
      });
      router.push("/dashboard");
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not save the inspection proforma.",
      });
    }
  }

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-lg font-semibold mt-4 mb-3 text-primary">{children}</h3>
  );


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Accordion type="multiple" defaultValue={['item-1']} className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="text-xl font-bold">School & Officer Details</AccordionTrigger>
                <AccordionContent className="px-1 pt-4 space-y-4">
                    <FormField control={form.control} name="schoolName" render={({ field }) => ( <FormItem> <FormLabel>School Name</FormLabel> <FormControl> <Input placeholder="e.g., Greenwood High" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    <FormField control={form.control} name="schoolDescription" render={({ field }) => ( <FormItem> <FormLabel>School Description</FormLabel> <FormControl> <Textarea placeholder="A short description of the school..." {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    <Separator/>
                    <SectionTitle>Visiting Officer</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name="visitingOfficerName" render={({ field }) => ( <FormItem> <FormLabel>Officer Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="visitingOfficerDesignation" render={({ field }) => ( <FormItem> <FormLabel>Designation</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="visitingOfficerEmployeeCode" render={({ field }) => ( <FormItem> <FormLabel>Employee Code</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="visitingOfficerMobileNo" render={({ field }) => ( <FormItem> <FormLabel>Mobile Number</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
                <AccordionTrigger className="text-xl font-bold">Teacher & Student Stats</AccordionTrigger>
                <AccordionContent className="px-1 pt-4 space-y-6">
                    <SectionTitle>Teacher Statistics</SectionTitle>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <FormField control={form.control} name="teacherSanctioned" render={({ field }) => (<FormItem> <FormLabel>Sanctioned</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="teacherWorking" render={({ field }) => (<FormItem> <FormLabel>Working</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="teacherPresent" render={({ field }) => (<FormItem> <FormLabel>Present</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="teacherInTime" render={({ field }) => (<FormItem> <FormLabel>In Time</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="teacherLate" render={({ field }) => (<FormItem> <FormLabel>Late</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="teacherOnLeave" render={({ field }) => (<FormItem> <FormLabel>On Leave</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <Separator />
                    <SectionTitle>Student Statistics</SectionTitle>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <FormField control={form.control} name="studentTotal" render={({ field }) => (<FormItem> <FormLabel>Total Students</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="studentAttendancePercentage" render={({ field }) => (<FormItem> <FormLabel>Attendance %</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="studentMdmOptedPercentage" render={({ field }) => (<FormItem> <FormLabel>MDM Opted %</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                     </div>
                     <FormField control={form.control} name="studentKitSuppliedPercentage" render={({ field }) => (<FormItem> <FormLabel>Student Kit Supplied %</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="kitNotDistributedReason" render={({ field }) => (<FormItem> <FormLabel>Reason for not distributing kit</FormLabel> <FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3">
                <AccordionTrigger className="text-xl font-bold">Academics & TABs</AccordionTrigger>
                <AccordionContent className="px-1 pt-4 space-y-6">
                    <SectionTitle>Academics</SectionTitle>
                    <div className="space-y-4">
                        <FormField control={form.control} name="awareOfCalendar" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Aware of Academic Calendar?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="syllabusCovered" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Syllabus Covered?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="workbooksCorrected" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Workbooks Corrected?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="assessmentsOnSchedule" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Assessments on Schedule?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="remedialPlanned" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Remedial Teaching Planned?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                    </div>

                    <Separator/>
                    <SectionTitle>Teacher Details (Lesson Plans & TABs)</SectionTitle>
                    <div className="space-y-2">
                        {fields.map((item, index) => (
                          <div key={item.id} className="flex items-center gap-4 p-2 border rounded-md">
                              <div className="flex-1">
                                <p className="font-semibold">{item.name} <span className="text-xs text-muted-foreground">({item.id})</span></p>
                              </div>
                              <FormField
                                control={form.control}
                                name={`teachers.${index}.practicingLessonPlan`}
                                render={({ field }) => (
                                  <FormItem className="flex items-center gap-2 space-y-0">
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                    <FormLabel className="text-sm font-normal">Practicing Plan?</FormLabel>
                                  </FormItem>
                                )}
                              />
                               <FormField
                                control={form.control}
                                name={`teachers.${index}.hasTab`}
                                render={({ field }) => (
                                  <FormItem className="flex items-center gap-2 space-y-0">
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                    <FormLabel className="text-sm font-normal">Has TAB?</FormLabel>
                                  </FormItem>
                                )}
                              />
                          </div>
                        ))}
                    </div>

                </AccordionContent>
            </AccordionItem>

             <AccordionItem value="item-4">
                <AccordionTrigger className="text-xl font-bold">Administration & Infrastructure</AccordionTrigger>
                <AccordionContent className="px-1 pt-4 space-y-6">
                    <SectionTitle>School Administration</SectionTitle>
                     <div className="space-y-4">
                        <FormField control={form.control} name="staffMeetings" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Staff Meetings Conducted?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="timetablesPrepared" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Timetables Prepared?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField control={form.control} name="toiletsMaintained" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Toilets Maintained?</FormLabel> </div> <FormControl> <Checkbox checked={field.value} onCheckedChange={field.onChange} /> </FormControl> </FormItem> )}/>
                        <FormField
                            control={form.control}
                            name="parentMeetings"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Parent Meetings Status</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex flex-col space-y-1"
                                    >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="Yes, Minutes Recorded" /></FormControl>
                                        <FormLabel className="font-normal">Yes, Minutes Recorded</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="Yes, Not Recorded" /></FormControl>
                                        <FormLabel className="font-normal">Yes, Not Recorded</FormLabel>
                                    </FormItem>
                                     <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="No" /></FormControl>
                                        <FormLabel className="font-normal">No</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                     </div>
                    <Separator/>
                     <SectionTitle>Infrastructure</SectionTitle>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <FormField control={form.control} name="infraCriticalIndicators" render={({ field }) => (<FormItem> <FormLabel>Critical Indicators</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="infraGirlsToilets" render={({ field }) => (<FormItem> <FormLabel>Girls Toilets</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="infraClassrooms" render={({ field }) => (<FormItem> <FormLabel>Classrooms</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="infraBuildings" render={({ field }) => (<FormItem> <FormLabel>Buildings</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
                <AccordionTrigger className="text-xl font-bold">Overall Observation</AccordionTrigger>
                 <AccordionContent className="px-1 pt-4 space-y-6">
                    <SectionTitle>Performance Ratings (1-5)</SectionTitle>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <FormField control={form.control} name="teacherPerformance" render={({ field }) => (<FormItem><FormLabel>Teacher Perf.</FormLabel><FormControl><Input type="number" min="1" max="5" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="studentPerformance" render={({ field }) => (<FormItem><FormLabel>Student Perf.</FormLabel><FormControl><Input type="number" min="1" max="5" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="schoolAdministrationScore" render={({ field }) => (<FormItem><FormLabel>Admin Perf.</FormLabel><FormControl><Input type="number" min="1" max="5" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="infrastructureScore" render={({ field }) => (<FormItem><FormLabel>Infrastructure</FormLabel><FormControl><Input type="number" min="1" max="5" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                    </div>
                    <FormField control={form.control} name="overallVisitNote" render={({ field }) => ( <FormItem> <FormLabel>Overall Visit Note</FormLabel> <FormControl> <Textarea placeholder="Summarize the visit..." {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                 </AccordionContent>
            </AccordionItem>
        </Accordion>

        <Button type="submit" className="w-full text-lg py-6" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : "Submit Inspection Proforma"}
        </Button>
      </form>
    </Form>
  );
}

    
