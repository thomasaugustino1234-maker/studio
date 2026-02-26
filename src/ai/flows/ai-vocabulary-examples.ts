'use server';
/**
 * @fileOverview A Genkit flow for generating example sentences for a given vocabulary word.
 *
 * - aiVocabularyExamples - A function that generates example sentences for a vocabulary word.
 * - AIVocabularyExamplesInput - The input type for the aiVocabularyExamples function.
 * - AIVocabularyExamplesOutput - The return type for the aiVocabularyExamples function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIVocabularyExamplesInputSchema = z.object({
  vocabularyWord: z.string().describe('The vocabulary word for which to generate example sentences.').min(1, 'Vocabulary word cannot be empty.'),
});
export type AIVocabularyExamplesInput = z.infer<typeof AIVocabularyExamplesInputSchema>;

const AIVocabularyExamplesOutputSchema = z.object({
  exampleSentences: z.array(z.string()).describe('An array of diverse example sentences using the vocabulary word.'),
});
export type AIVocabularyExamplesOutput = z.infer<typeof AIVocabularyExamplesOutputSchema>;

export async function aiVocabularyExamples(input: AIVocabularyExamplesInput): Promise<AIVocabularyExamplesOutput> {
  return aiVocabularyExamplesFlow(input);
}

const generateVocabularyExamplesPrompt = ai.definePrompt({
  name: 'generateVocabularyExamplesPrompt',
  input: { schema: AIVocabularyExamplesInputSchema },
  output: { schema: AIVocabularyExamplesOutputSchema },
  prompt: `You are an expert language tutor. Generate exactly five diverse and natural-sounding example sentences using the vocabulary word provided.
Each sentence should demonstrate a different common usage or context of the word, if possible. Ensure the sentences are grammatically correct and appropriate for a language learner.

Vocabulary Word: {{{vocabularyWord}}}

Output in JSON format as an array of strings, like this: {"exampleSentences": ["Sentence 1.", "Sentence 2.", ...]}`, 
});

const aiVocabularyExamplesFlow = ai.defineFlow(
  {
    name: 'aiVocabularyExamplesFlow',
    inputSchema: AIVocabularyExamplesInputSchema,
    outputSchema: AIVocabularyExamplesOutputSchema,
  },
  async (input) => {
    const { output } = await generateVocabularyExamplesPrompt(input);
    if (!output) {
      throw new Error('Failed to generate example sentences.');
    }
    return output;
  }
);
