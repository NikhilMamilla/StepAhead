'use server';

/**
 * @fileOverview An AI-powered resume generation flow.
 *
 * - generateResume - A function that generates a resume based on user data and a template.
 * - ResumeInput - The input type for the generateResume function.
 * - ResumeOutput - The return type for the generateResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeInputSchema = z.object({
  template: z
    .string()
    .describe('The template to use for the resume, in markdown format.'),
  githubProfile: z.string().describe('The link to the user\'s GitHub profile.'),
  codingProfiles: z
    .string()
    .describe('Links to the user\'s coding profiles (e.g., LeetCode, HackerRank).'),
  additionalDetails: z
    .string()
    .optional()
    .describe('Any additional details to include in the resume.'),
});
export type ResumeInput = z.infer<typeof ResumeInputSchema>;

const ResumeOutputSchema = z.object({
  resume: z.string().describe('The generated resume in markdown format.'),
});
export type ResumeOutput = z.infer<typeof ResumeOutputSchema>;

export async function generateResume(input: ResumeInput): Promise<ResumeOutput> {
  return generateResumeFlow(input);
}

const resumePrompt = ai.definePrompt({
  name: 'resumePrompt',
  input: {schema: ResumeInputSchema},
  output: {schema: ResumeOutputSchema},
  prompt: `You are an AI resume builder. You will generate a resume in markdown format based on the provided template, GitHub profile, coding profiles, and additional details.

Template:
{{template}}

GitHub Profile: {{githubProfile}}

Coding Profiles: {{codingProfiles}}

Additional Details: {{additionalDetails}}

Please ensure the generated resume is well-formatted and highlights the user's skills and experience effectively.
`,
});

const generateResumeFlow = ai.defineFlow(
  {
    name: 'generateResumeFlow',
    inputSchema: ResumeInputSchema,
    outputSchema: ResumeOutputSchema,
  },
  async input => {
    const {output} = await resumePrompt(input);
    return output!;
  }
);
