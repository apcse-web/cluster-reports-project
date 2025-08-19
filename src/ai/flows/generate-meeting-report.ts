'use server';

/**
 * @fileOverview This file defines the generateMeetingReport flow, which generates a summary report from cluster data with recommendations.
 *
 * - generateMeetingReport - A function that takes cluster data as input and returns a meeting report.
 * - GenerateMeetingReportInput - The input type for the generateMeetingReport function.
 * - GenerateMeetingReportOutput - The return type for the generateMeetingReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMeetingReportInputSchema = z.object({
  clusterData: z
    .string()
    .describe('The cluster data to generate a report from.'),
});
export type GenerateMeetingReportInput = z.infer<typeof GenerateMeetingReportInputSchema>;

const GenerateMeetingReportOutputSchema = z.object({
  report: z.string().describe('The generated meeting report.'),
  recommendations: z.string().describe('The recommendations to improve cluster performance.'),
});
export type GenerateMeetingReportOutput = z.infer<typeof GenerateMeetingReportOutputSchema>;

export async function generateMeetingReport(input: GenerateMeetingReportInput): Promise<GenerateMeetingReportOutput> {
  return generateMeetingReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMeetingReportPrompt',
  input: {schema: GenerateMeetingReportInputSchema},
  output: {schema: GenerateMeetingReportOutputSchema},
  prompt: `You are an AI assistant helping a Cluster HM admin prepare for a meeting. Generate a summary report based on the following cluster data, and provide recommendations to improve cluster performance.\n\nCluster Data: {{{clusterData}}}\n\nReport: \nRecommendations: `,
});

const generateMeetingReportFlow = ai.defineFlow(
  {
    name: 'generateMeetingReportFlow',
    inputSchema: GenerateMeetingReportInputSchema,
    outputSchema: GenerateMeetingReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
