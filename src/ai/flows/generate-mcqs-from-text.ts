'use server';

/**
 * @fileOverview Generates multiple-choice questions (MCQs) from input Environmental Science text content.
 *
 * - generateMcqsFromText - A function that generates MCQs from text.
 * - GenerateMcqsFromTextInput - The input type for the generateMcqsFromText function.
 * - GenerateMcqsFromTextOutput - The return type for the generateMcqsFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMcqsFromTextInputSchema = z.string().describe('Environmental Science text content to generate MCQs from.');
export type GenerateMcqsFromTextInput = z.infer<typeof GenerateMcqsFromTextInputSchema>;

const GenerateMcqsFromTextOutputSchema = z.string().describe('Generated MCQs in the specified format.');
export type GenerateMcqsFromTextOutput = z.infer<typeof GenerateMcqsFromTextOutputSchema>;

export async function generateMcqsFromText(text: GenerateMcqsFromTextInput): Promise<GenerateMcqsFromTextOutput> {
  return generateMcqsFromTextFlow(text);
}

const generateMcqsPrompt = ai.definePrompt({
  name: 'generateMcqsPrompt',
  input: {schema: GenerateMcqsFromTextInputSchema},
  output: {schema: GenerateMcqsFromTextOutputSchema},
  prompt: `You are an EVS MCQ Question Generator.\n
You will receive a long text containing questions with only ONE correct answer provided for each question. \nYour job is to:\n
1. Convert each question into a proper MCQ with 4 options.\n2. Keep the given answer EXACTLY as the correct option.\n3. Generate 3 other plausible but incorrect distractor options.\n4. Randomize the position of the correct answer (do NOT always keep it at A).\n5. Maintain the question numbering as provided.\n6. Format output EXACTLY like this:\n\nQ1. <question text>\nA. <option 1>\nB. <option 2>\nC. <option 3>\nD. <option 4>\nCorrect Option: <A/B/C/D>\n\nQ2. <question text>\n…\n\nIMPORTANT RULES:\n- Do NOT modify the correct answer in any way.\n- Wrong options must look believable and from similar difficulty level.\n- No explanation needed.\n- Keep formatting clean and exam-like.\n\nGenerate MCQs for ALL questions in the following text:\n\n{{{text}}}`, // Input text containing questions and answers
});

const generateMcqsFromTextFlow = ai.defineFlow(
  {
    name: 'generateMcqsFromTextFlow',
    inputSchema: GenerateMcqsFromTextInputSchema,
    outputSchema: GenerateMcqsFromTextOutputSchema,
  },
  async text => {
    const {output} = await generateMcqsPrompt(text);
    return output!;
  }
);
