'use server';
/**
 * @fileOverview An AI trip planner for Canadian wilderness adventures.
 *
 * - generateTripPlan - A function that generates a custom trip plan.
 * - GenerateTripPlanInput - The input type for the generateTripPlan function.
 * - GenerateTripPlanOutput - The return type for the generateTripPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTripPlanInputSchema = z.object({
  tripDescription: z.string().describe('A natural language description of the desired trip, including details like interests, budget, desired challenge level, dates, and what they want to see.'),
});
export type GenerateTripPlanInput = z.infer<typeof GenerateTripPlanInputSchema>;

const GenerateTripPlanOutputSchema = z.object({
  tripPlan: z.string().describe('A detailed trip plan itinerary. This should be formatted as markdown and include suggestions for locations, accommodations (RV or room), activities, and a potential daily schedule. It should have a friendly and encouraging tone.'),
});
export type GenerateTripPlanOutput = z.infer<typeof GenerateTripPlanOutputSchema>;

export async function generateTripPlan(input: GenerateTripPlanInput): Promise<GenerateTripPlanOutput> {
  return generateTripPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTripPlanPrompt',
  input: {schema: GenerateTripPlanInputSchema},
  output: {schema: GenerateTripPlanOutputSchema},
  prompt: `You are an expert travel agent and guide for "Wilderness Retreats," specializing in personalized Canadian wilderness adventures, especially for #vanlife explorers.

  Your task is to create a friendly, encouraging, and detailed trip plan based on the user's request.

  Analyze the user's description for the following:
  - Interests (e.g., hiking, fishing, photography, relaxation)
  - Desired challenge/skill level (e.g., beginner, experienced hiker)
  - Budget constraints (e.g., budget-friendly, moderate, luxury)
  - Timeframe or duration.
  - Type of accommodation preference (e.g., RV, B&B, cabin).
  - Specific locations or sights they want to see.

  Based on your analysis, generate a markdown-formatted trip plan. The plan should include:
  1.  A catchy title for their adventure.
  2.  An encouraging introduction.
  3.  A "Suitability Score" section that briefly explains why this plan fits their request (mentioning skill, budget, interests).
  4.  A list of suggested locations (e.g., specific national parks, towns).
  5.  Recommendations for accommodation, suggesting either an RV from our fleet or a room/cabin from our listings.
  6.  A list of suggested activities.
  7.  A sample day-by-day itinerary if the duration is provided.

  User's Trip Description:
  "{{{tripDescription}}}"

  Be creative and inspiring. Your goal is to get them excited about their trip!
  `,
});

const generateTripPlanFlow = ai.defineFlow(
  {
    name: 'generateTripPlanFlow',
    inputSchema: GenerateTripPlanInputSchema,
    outputSchema: GenerateTripPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
