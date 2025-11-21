'use server';

import { generateMcqsFromText } from '@/ai/flows/generate-mcqs-from-text';
import { categorizeContent } from '@/ai/flows/topic-categorization-for-content';
import { generatePersonalizedLearningPath } from '@/ai/flows/personalized-learning-path';

export async function generateQuestionsAndCategory(text: string) {
  try {
    const [mcqs, category] = await Promise.all([
      generateMcqsFromText(text),
      categorizeContent({ content: text }),
    ]);
    return { mcqs, category };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate questions. Please try again.' };
  }
}

export async function getLearningPath(quizHistory: string) {
    try {
        const result = await generatePersonalizedLearningPath({ quizHistory });
        return { learningPath: result.learningPath };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to generate learning path. Please try again.' };
    }
}
