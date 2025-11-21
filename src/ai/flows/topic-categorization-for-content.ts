'use server';
/**
 * @fileOverview Automatically categorizes Environmental Science content by topic and subtopic.
 *
 * - categorizeContent - A function that handles the content categorization process.
 * - CategorizeContentInput - The input type for the categorizeContent function.
 * - CategorizeContentOutput - The return type for the categorizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeContentInputSchema = z.object({
  content: z.string().describe('The Environmental Science content to categorize.'),
});
export type CategorizeContentInput = z.infer<typeof CategorizeContentInputSchema>;

const CategorizeContentOutputSchema = z.object({
  topic: z.string().describe('The main topic of the content.'),
  subtopic: z.string().describe('The specific subtopic of the content.'),
});
export type CategorizeContentOutput = z.infer<typeof CategorizeContentOutputSchema>;

export async function categorizeContent(input: CategorizeContentInput): Promise<CategorizeContentOutput> {
  return categorizeContentFlow(input);
}

const categorizeContentPrompt = ai.definePrompt({
  name: 'categorizeContentPrompt',
  input: {schema: CategorizeContentInputSchema},
  output: {schema: CategorizeContentOutputSchema},
  prompt: `You are an expert Environmental Science content categorizer.

  Given the following content, identify the main topic and the specific subtopic.

  Content: {{{content}}}

  Topic:
  Subtopic:`,
});

const categorizeContentFlow = ai.defineFlow(
  {
    name: 'categorizeContentFlow',
    inputSchema: CategorizeContentInputSchema,
    outputSchema: CategorizeContentOutputSchema,
  },
  async input => {
    const {output} = await categorizeContentPrompt(input);
    return output!;
  }
);
