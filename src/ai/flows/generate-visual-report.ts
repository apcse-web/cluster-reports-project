'use server';

/**
 * @fileOverview This file defines a flow to generate a visual school report, including text summaries and chart data.
 *
 * - generateVisualSchoolReport - A function that takes school data and returns a report with text and chart config.
 * - GenerateVisualSchoolReportInput - The input type for the function.
 * - GenerateVisualSchoolReportOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateVisualSchoolReportInputSchema = z.object({
  schoolData: z
    .string()
    .describe('A JSON string representing an array of school data objects.'),
});
export type GenerateVisualSchoolReportInput = z.infer<
  typeof GenerateVisualSchoolReportInputSchema
>;

const ChartDataItemSchema = z.object({
  name: z.string().describe('The name of the school.'),
  academicPerformance: z
    .number()
    .describe('The academic performance score of the school.'),
  infrastructureScore: z
    .number()
    .describe('The infrastructure score of the school.'),
});

export const GenerateVisualSchoolReportOutputSchema = z.object({
  report: z
    .string()
    .describe(
      'A concise, well-formatted summary report in a single paragraph, suitable for a meeting. Highlight key trends, significant issues, and overall cluster health.'
    ),
  recommendations: z
    .string()
    .describe(
      'A set of actionable, bulleted recommendations to improve school performance across the cluster. Focus on the most critical areas identified in the data.'
    ),
  chartData: z
    .array(ChartDataItemSchema)
    .describe(
      'An array of objects, where each object represents a school and contains its name, academic performance score, and infrastructure score, to be used for a bar chart.'
    ),
});
export type GenerateVisualSchoolReportOutput = z.infer<
  typeof GenerateVisualSchoolReportOutputSchema
>;

export async function generateVisualSchoolReport(
  input: GenerateVisualSchoolReportInput
): Promise<GenerateVisualSchoolReportOutput> {
  return generateVisualSchoolReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVisualSchoolReportPrompt',
  input: { schema: GenerateVisualSchoolReportInputSchema },
  output: { schema: GenerateVisualSchoolReportOutputSchema },
  prompt: `You are an expert educational analyst AI assisting a Cluster Headmaster. Your task is to analyze the provided JSON data for all schools in the cluster and generate:
1.  A concise, professional report.
2.  A set of actionable recommendations.
3.  A JSON object formatted for a comparison chart.

Analyze the following data:
{{{schoolData}}}

Based on your analysis, provide the three outputs as a single JSON object. For 'chartData', extract the 'name', 'academicPerformance', and 'infrastructureScore' for each school.
`,
});

const generateVisualSchoolReportFlow = ai.defineFlow(
  {
    name: 'generateVisualSchoolReportFlow',
    inputSchema: GenerateVisualSchoolReportInputSchema,
    outputSchema: GenerateVisualSchoolReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
