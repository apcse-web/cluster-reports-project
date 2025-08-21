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
    .describe('A JSON string representing an array of school data objects.'),
});
export type GenerateSchoolReportInput = z.infer<typeof GenerateSchoolReportInputSchema>;

const GenerateSchoolReportOutputSchema = z.object({
  report: z.string().describe('A concise, well-formatted summary report in a single paragraph, suitable for a meeting. Highlight key trends, significant issues, and overall cluster health.'),
  recommendations: z.string().describe('A set of actionable, bulleted recommendations to improve school performance across the cluster. Focus on the most critical areas identified in the data.'),
});
export type GenerateSchoolReportOutput = z.infer<typeof GenerateSchoolReportOutputSchema>;

export async function generateSchoolReport(input: GenerateSchoolReportInput): Promise<GenerateSchoolReportOutput> {
  return generateSchoolReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSchoolReportPrompt',
  input: {schema: GenerateSchoolReportInputSchema},
  output: {schema: GenerateSchoolReportOutputSchema},
  prompt: `You are an expert educational analyst AI assisting a Cluster Headmaster for a crucial administrative meeting. Your task is to analyze the provided JSON data for all schools in the cluster and generate a concise, professional report and a set of actionable recommendations.

Analyze the following data:
{{{schoolData}}}

Based on your analysis, provide:
1.  **Summary Report:** A brief, single-paragraph summary of the cluster's overall status. Identify critical issues (e.g., low attendance, infrastructure deficits, poor academic scores) and positive trends.
2.  **Recommendations:** A clear, bulleted list of prioritized recommendations to address the identified issues and improve overall school performance.
`,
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
