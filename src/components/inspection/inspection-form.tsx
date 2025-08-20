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

const formSchema = z.object({
  schoolName: z.string().min(1, "School name is required."),
  schoolDescription: z.string().min(1, "School description is required."),
  visitingOfficerName: z.string().min(1, "Officer name is required."),
  visitingOfficerDesignation: z.string().min(1, "Designation is required."),
  teacherSanctioned: z.coerce.number().min(0),
  studentTotal: z.coerce.number().min(0),
  syllabusCovered: z.enum(["Yes", "No"]),
  toiletsMaintained: z.enum(["Yes", "No"]),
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
      schoolName: "",
      schoolDescription: "",
      visitingOfficerName: "CHILUKURI GOPI",
      visitingOfficerDesignation: "Mandal Education Officer",
      teacherSanctioned: 5,
      studentTotal: 16,
      syllabusCovered: "Yes",
      toiletsMaintained: "Yes",
      teacherPerformance: 4,
      studentPerformance: 4,
      infrastructureScore: 80,
      overallVisitNote: "Satisfied",
    },
  });

  function onSubmit(values: FormValues) {
    // This is a temporary flow to simulate a backend.
    // In a real app, this would be an API call.
    try {
      const newSchool: School = {
        ...schoolDetails,
        id: `school-${Math.random().toString(36).substr(2, 9)}`,
        name: values.schoolName,
        description: values.schoolDescription,
        status: values.teacherPerformance > 3.5 ? 'Healthy' : 'Warning',
        academicPerformance: (values.teacherPerformance / 5) * 100,
        studentTeacherRatio: Math.round(values.studentTotal / values.teacherSanctioned) || 0,
        infrastructureScore: values.infrastructureScore,
        facultyCount: values.teacherSanctioned,
        visitingOfficer: {
          ...schoolDetails.visitingOfficer,
          name: values.visitingOfficerName,
          designation: values.visitingOfficerDesignation,
          visitTime: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
        },
        teacherStats: {
            ...schoolDetails.teacherStats,
            sanctioned: values.teacherSanctioned,
            working: values.teacherSanctioned,
            present: values.teacherSanctioned,
        },
        studentStats: {
            ...schoolDetails.studentStats,
            total: values.studentTotal,
        },
        academics: {
            ...schoolDetails.academics,
            syllabusCovered: values.syllabusCovered === "Yes",
        },
        schoolAdministration: {
            ...schoolDetails.schoolAdministration,
            toiletsMaintained: values.toiletsMaintained === "Yes",
        },
        overallObservation: {
            ...schoolDetails.overallObservation,
            teacherPerformance: values.teacherPerformance,
            studentPerformance: values.studentPerformance,
            infrastructure: (values.infrastructureScore / 100) * 5,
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
    <h3 className="text-lg font-semibold mt-4 mb-2 text-primary">{children}</h3>
  );


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Accordion type="multiple" defaultValue={['item-1', 'item-2']} className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="text-xl font-bold">School & Officer Details</AccordionTrigger>
                <AccordionContent className="px-1">
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="schoolName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>School Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Greenwood High" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="schoolDescription"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>School Description</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="A short description of the school..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Separator/>
                        <SectionTitle>Visiting Officer</SectionTitle>
                         <FormField
                            control={form.control}
                            name="visitingOfficerName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Officer Name</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="visitingOfficerDesignation"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Designation</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
                <AccordionTrigger className="text-xl font-bold">Core Metrics</AccordionTrigger>
                <AccordionContent className="px-1">
                     <div className="space-y-6">
                        <SectionTitle>Teachers & Students</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <FormField
                                control={form.control}
                                name="teacherSanctioned"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Teachers Sanctioned</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="studentTotal"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Total Students</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <SectionTitle>Academics & Admin</SectionTitle>
                         <FormField
                            control={form.control}
                            name="syllabusCovered"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Is syllabus covered as per academic calendar?</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex space-x-4"
                                    >
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Yes" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Yes</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="No" />
                                        </FormControl>
                                        <FormLabel className="font-normal">No</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name="toiletsMaintained"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Are toilets well maintained?</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex space-x-4"
                                    >
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Yes" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Yes</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="No" />
                                        </FormControl>
                                        <FormLabel className="font-normal">No</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
                <AccordionTrigger className="text-xl font-bold">Overall Observation</AccordionTrigger>
                 <AccordionContent className="px-1">
                     <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="teacherPerformance"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Teacher Performance (1-5)</FormLabel>
                                    <FormControl>
                                        <Input type="number" min="1" max="5" step="0.1" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="studentPerformance"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Student Performance (1-5)</FormLabel>
                                    <FormControl>
                                        <Input type="number" min="1" max="5" step="0.1" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="infrastructureScore"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Infrastructure Score (1-100)</FormLabel>
                                    <FormControl>
                                        <Input type="number" min="1" max="100" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                         <FormField
                            control={form.control}
                            name="overallVisitNote"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Overall Visit Note</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Summarize the visit..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                     </div>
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
