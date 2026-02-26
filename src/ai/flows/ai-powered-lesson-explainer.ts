'use server';
/**
 * @fileOverview An AI agent that provides explanations, examples, and grammar breakdowns for challenging language learning concepts or questions.
 *
 * - explainLessonConcept - A function that handles the AI-powered explanation process.
 * - ExplainLessonConceptInput - The input type for the explainLessonConcept function.
 * - ExplainLessonConceptOutput - The return type for the explainLessonConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainLessonConceptInputSchema = z.object({
  concept: z
    .string()
    .describe('The challenging language learning concept or question to be explained.'),
  language: z.string().describe('The language the user is currently learning (e.g., "Spanish", "French").'),
  context: z
    .string()
    .optional()
    .describe(
      'Optional: Additional context from the lesson, previous questions, or conversation history relevant to the concept.'
    ),
});
export type ExplainLessonConceptInput = z.infer<typeof ExplainLessonConceptInputSchema>;

const ExplainLessonConceptOutputSchema = z.object({
  explanation: z.string().describe('A clear and concise explanation of the concept or answer to the question.'),
  additionalExamples: z
    .array(z.string())
    .optional()
    .describe('Optional: An array of additional example sentences or phrases demonstrating the concept in use.'),
  grammarBreakdown: z
    .string()
    .optional()
    .describe(
      'Optional: A detailed breakdown of any relevant grammar rules associated with the concept, if applicable.'
    ),
});
export type ExplainLessonConceptOutput = z.infer<typeof ExplainLessonConceptOutputSchema>;

export async function explainLessonConcept(input: ExplainLessonConceptInput): Promise<ExplainLessonConceptOutput> {
  return explainLessonConceptFlow(input);
}

const explainLessonConceptPrompt = ai.definePrompt({
  name: 'explainLessonConceptPrompt',
  input: {schema: ExplainLessonConceptInputSchema},
  output: {schema: ExplainLessonConceptOutputSchema},
  prompt: `You are an expert language tutor specializing in helping students understand challenging concepts in {{language}}. Your goal is to provide clear, helpful, and encouraging explanations.

The user needs help understanding the following concept or question:
Concept/Question: {{{concept}}}

{{#if context}}
Here is some additional context from their current lesson or conversation:
Context: {{{context}}}
{{/if}}

Provide a comprehensive explanation. If relevant, include additional examples and a grammar breakdown. Format your response strictly as JSON according to the following schema. Make sure to generate all required fields.

Explanation: Provide a clear and concise explanation.
Additional Examples: Provide a list of example sentences or phrases, if appropriate.
Grammar Breakdown: Provide a detailed breakdown of grammar rules, if applicable.`,
});

const explainLessonConceptFlow = ai.defineFlow(
  {
    name: 'explainLessonConceptFlow',
    inputSchema: ExplainLessonConceptInputSchema,
    outputSchema: ExplainLessonConceptOutputSchema,
  },
  async input => {
    const {output} = await explainLessonConceptPrompt(input);
    return output!;
  }
);
