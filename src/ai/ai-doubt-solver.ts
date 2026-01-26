'use server';

/**
 * @fileOverview Doubt solver widget AI agent.
 *
 * - solveDoubt - A function that handles the doubt solving process.
 * - SolveDoubtInput - The input type for the solveDoubt function.
 * - SolveDoubtOutput - The return type for the solveDoubt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolveDoubtInputSchema = z.object({
  question: z.string().describe('The question from the student.'),
  context: z.string().optional().describe('The context of the roadmap the student is currently viewing.'),
});
export type SolveDoubtInput = z.infer<typeof SolveDoubtInputSchema>;

const SolveDoubtOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type SolveDoubtOutput = z.infer<typeof SolveDoubtOutputSchema>;

export async function solveDoubt(input: SolveDoubtInput): Promise<SolveDoubtOutput> {
  return solveDoubtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'solveDoubtPrompt',
  input: {schema: SolveDoubtInputSchema},
  output: {schema: SolveDoubtOutputSchema},
  prompt: `You are a helpful AI assistant that answers student questions about course content.

  Question: {{{question}}}

  {{#if context}}
  Context: {{{context}}}
  {{/if}}
  `,
});

const solveDoubtFlow = ai.defineFlow(
  {
    name: 'solveDoubtFlow',
    inputSchema: SolveDoubtInputSchema,
    outputSchema: SolveDoubtOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
