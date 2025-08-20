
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

// Greatly simplified schema to ensure stability and fix the runtime error.
const formSchema = z.object({
  schoolName: z.string().min(1, "School name is required."),
  schoolDescription: z.string().min(1, "School description is required."),
  visitingOfficerName: z.string().min(1, "Officer name is required."),
  visitingOfficerEmployeeCode: z.string().min(1, "Employee code is required."),
  visitingOfficerMobileNo: z.string().min(1, "Mobile number is required."),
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
      visitingOfficerEmployeeCode: "123456",
      visitingOfficerMobileNo: "9908080789",
      overallVisitNote: "Satisfied. School is performing well.",
    },
  });

    function onSubmit(values: FormValues) {
    try {
      // Create a new school object with simplified data
      const newSchool: School = {
        ...schoolDetails, // Use mock data as a base
        id: `school-${Math.random().toString(36).substr(2, 9)}`,
        name: values.schoolName,
        description: values.schoolDescription,
        status: 'Healthy', // Default status
        academicPerformance: 80, // Default value
        studentTeacherRatio: 20, // Default value
        infrastructureScore: 85, // Default value
        facultyCount: 5, // Default value
        visitingOfficer: {
          ...schoolDetails.visitingOfficer,
          name: values.visitingOfficerName,
          mobileNo: values.visitingOfficerMobileNo,
          visitTime: new Date().toLocaleString(),
        },
        overallObservation: {
            ...schoolDetails.overallObservation,
            visitNote: values.overallVisitNote,
        }
      };
      
      sessionStorage.setItem('newSchool', JSON.stringify(newSchool));

      toast({
        title: "Proforma Submitted",
        description: `School "${values.schoolName}" has been added. Redirecting...`,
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
        
        <SectionTitle>School & Officer Details</SectionTitle>
        <FormField control={form.control} name="schoolName" render={({ field }) => ( <FormItem> <FormLabel>School Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="schoolDescription" render={({ field }) => ( <FormItem> <FormLabel>School Description</FormLabel> <FormControl> <Textarea {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerName" render={({ field }) => ( <FormItem> <FormLabel>Officer Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerEmployeeCode" render={({ field }) => ( <FormItem> <FormLabel>Employee Code</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="visitingOfficerMobileNo" render={({ field }) => ( <FormItem> <FormLabel>Mobile Number</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        
        <SectionTitle>Overall Observation</SectionTitle>
        <FormField control={form.control} name="overallVisitNote" render={({ field }) => ( <FormItem> <FormLabel>Overall Visit Note</FormLabel> <FormControl> <Textarea {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>

        <Button type="submit" className="w-full text-lg py-6 mt-8" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : "Submit Inspection Proforma"}
        </Button>
      </form>
    </Form>
  );
}
