
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { schoolDetails, type School } from "@/lib/mock-data";
import { Textarea } from "../ui/textarea";

// Simplified schema to ensure stability
const formSchema = z.object({
  schoolName: z.string().min(1, "School name is required."),
  schoolDescription: z.string().min(1, "School description is required."),
  visitingOfficerName: z.string().min(1, "Officer name is required."),
  visitingOfficerDesignation: z.string().min(1, "Designation is required."),
  visitingOfficerEmployeeCode: z.string().min(1, "Employee code is required."),
  visitingOfficerMobileNo: z.string().min(1, "Mobile number is required."),
  teacherSanctioned: z.coerce.number().min(0),
  teacherWorking: z.coerce.number().min(0),
  teacherPresent: z.coerce.number().min(0),
  studentTotal: z.coerce.number().min(0),
  teacherPerformance: z.coerce.number().min(1).max(5),
  studentPerformance: z.coerce.number().min(1).max(5),
  infrastructureScore: z.coerce.number().min(1).max(5),
  overallVisitNote: z.string().min(1, "Overall visit note is required."),
});

type FormValues = z.infer<typeof formSchema>;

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
      studentTotal: 16,
      teacherPerformance: 4,
      studentPerformance: 4,
      infrastructureScore: 4,
      overallVisitNote: "Satisfied",
    },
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
        },
        studentStats: {
            ...schoolDetails.studentStats,
            total: values.studentTotal,
        },
        overallObservation: {
            ...schoolDetails.overallObservation,
            teacherPerformance: values.teacherPerformance,
            studentPerformance: values.studentPerformance,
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
    <h3 className="text-xl font-bold mt-8 mb-4 text-primary border-b pb-2">{children}</h3>
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
        <SectionTitle>School &amp; Officer Details</SectionTitle>
        <FormField control={form.control} name="schoolName" render={({ field }) => ( <FormItem> <FormLabel>School Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="schoolDescription" render={({ field }) => ( <FormItem> <FormLabel>School Description</FormLabel> <FormControl> <Textarea {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerName" render={({ field }) => ( <FormItem> <FormLabel>Officer Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerDesignation" render={({ field }) => ( <FormItem> <FormLabel>Designation</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerEmployeeCode" render={({ field }) => ( <FormItem> <FormLabel>Employee Code</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerMobileNo" render={({ field }) => ( <FormItem> <FormLabel>Mobile Number</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        
        <SectionTitle>Teacher &amp; Student Stats</SectionTitle>
        <FormField control={form.control} name="teacherSanctioned" render={({ field }) => (<FormItem> <FormLabel>Sanctioned Teachers</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="teacherWorking" render={({ field }) => (<FormItem> <FormLabel>Working Teachers</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="teacherPresent" render={({ field }) => (<FormItem> <FormLabel>Present Teachers</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="studentTotal" render={({ field }) => (<FormItem> <FormLabel>Total Students</FormLabel> <FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />

        <SectionTitle>Overall Observation</SectionTitle>
        <FormField control={form.control} name="teacherPerformance" render={({ field }) => (<FormItem><FormLabel>Teacher Performance (1-5)</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>)}/>
        <FormField control={form.control} name="studentPerformance" render={({ field }) => (<FormItem><FormLabel>Student Performance (1-5)</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>)}/>
        <FormField control={form.control} name="infrastructureScore" render={({ field }) => (<FormItem><FormLabel>Infrastructure (1-5)</FormLabel><FormControl><Input type="number" min="1" max="5" {...field} /></FormControl><FormMessage /></FormItem>)}/>
        <FormField control={form.control} name="overallVisitNote" render={({ field }) => ( <FormItem> <FormLabel>Overall Visit Note</FormLabel> <FormControl> <Textarea {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>

        <Button type="submit" className="w-full text-lg py-6 mt-8" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : "Submit Inspection Proforma"}
        </Button>
      </form>
    </Form>
  );
}
