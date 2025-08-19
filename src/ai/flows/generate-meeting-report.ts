'use server';

/**
 * @fileOverview This file defines the generateSchoolReport flow, which generates a summary report from school data with recommendations.
 *
 * - generateSchoolReport - A function that takes school data as input and returns a school report.
 * - GenerateSchoolReportInput - The input type for the generateSchoolReport function.
 * - GenerateSchoolReportOutput - The return type for the generateSchoolReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSchoolReportInputSchema = z.object({
  schoolData: z
    .string()
    .describe('The school data to generate a report from.'),
});
export type GenerateSchoolReportInput = z.infer<typeof GenerateSchoolReportInputSchema>;

const GenerateSchoolReportOutputSchema = z.object({
  report: z.string().describe('The generated school report.'),
  recommendations: z.string().describe('The recommendations to improve school performance.'),
});
export type GenerateSchoolReportOutput = z.infer<typeof GenerateSchoolReportOutputSchema>;

export async function generateSchoolReport(input: GenerateSchoolReportInput): Promise<GenerateSchoolReportOutput> {
  return generateSchoolReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSchoolReportPrompt',
  input: {schema: GenerateSchoolReportInputSchema},
  output: {schema: GenerateSchoolReportOutputSchema},
  prompt: `You are an AI assistant helping a Headmaster prepare for a meeting. Generate a summary report based on the following school data, and provide recommendations to improve school performance.\n\nSchool Data: {{{schoolData}}}\n\nReport: \nRecommendations: `,
});

const generateSchoolReportFlow = ai.defineFlow(
  {
    name: 'generateSchoolReportFlow',
    inputSchema: GenerateSchoolReportInputSchema,
    outputSchema: GenerateSchoolReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
