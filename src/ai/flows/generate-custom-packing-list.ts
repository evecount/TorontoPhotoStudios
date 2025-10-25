'use server';
/**
 * @fileOverview Generates a custom packing list based on trip type, destination, and duration.
 *
 * - generateCustomPackingList - A function that generates the packing list.
 * - GenerateCustomPackingListInput - The input type for the generateCustomPackingList function.
 * - GenerateCustomPackingListOutput - The return type for the generateCustomPackingList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCustomPackingListInputSchema = z.object({
  tripType: z.enum(['single', 'couple', 'family']).describe('The type of trip (single, couple, or family).'),
  destination: z.string().describe('The destination of the trip.'),
  duration: z.number().describe('The duration of the trip in days.'),
});
export type GenerateCustomPackingListInput = z.infer<typeof GenerateCustomPackingListInputSchema>;

const GenerateCustomPackingListOutputSchema = z.object({
  packingList: z.string().describe('A list of items to pack for the trip.'),
});
export type GenerateCustomPackingListOutput = z.infer<typeof GenerateCustomPackingListOutputSchema>;

export async function generateCustomPackingList(input: GenerateCustomPackingListInput): Promise<GenerateCustomPackingListOutput> {
  return generateCustomPackingListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomPackingListPrompt',
  input: {schema: GenerateCustomPackingListInputSchema},
  output: {schema: GenerateCustomPackingListOutputSchema},
  prompt: `You are an AI assistant designed to generate custom packing lists for wilderness retreats in Canada.

  Based on the following information, create a packing list. The packing list should be tailored to the specific trip type, destination, and duration.

  Trip Type: {{{tripType}}}
  Destination: {{{destination}}}
  Duration: {{{duration}}} days

  Consider the climate and potential activities at the destination. The list must consider what is best to have for a safe and enjoyable trip.
  Return only the packing list.
  `,
});

const generateCustomPackingListFlow = ai.defineFlow(
  {
    name: 'generateCustomPackingListFlow',
    inputSchema: GenerateCustomPackingListInputSchema,
    outputSchema: GenerateCustomPackingListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
