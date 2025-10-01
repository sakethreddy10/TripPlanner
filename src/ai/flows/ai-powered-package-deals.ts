'use server';

/**
 * @fileOverview Provides AI-powered travel package suggestions based on destination and duration preferences.
 *
 * - suggestTravelPackages - A function that suggests travel packages.
 * - SuggestTravelPackagesInput - The input type for the suggestTravelPackages function.
 * - SuggestTravelPackagesOutput - The return type for the suggestTravelPackages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTravelPackagesInputSchema = z.object({
  destination: z.string().describe('The desired travel destination (city, country, or landmark).'),
  duration: z.string().describe('The desired duration of the trip (e.g., "3 days", "1 week").'),
});
export type SuggestTravelPackagesInput = z.infer<typeof SuggestTravelPackagesInputSchema>;

const SuggestTravelPackagesOutputSchema = z.object({
  packages: z.array(
    z.object({
      name: z.string().describe('The name of the travel package.'),
      description: z.string().describe('A description of the travel package, including activities and highlights.'),
      price: z.number().describe('The price of the travel package.'),
      imageUrl: z.string().describe('An image representing the travel package.'),
    })
  ).describe('A list of suggested travel packages.'),
});
export type SuggestTravelPackagesOutput = z.infer<typeof SuggestTravelPackagesOutputSchema>;

export async function suggestTravelPackages(input: SuggestTravelPackagesInput): Promise<SuggestTravelPackagesOutput> {
  return suggestTravelPackagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTravelPackagesPrompt',
  input: {schema: SuggestTravelPackagesInputSchema},
  output: {schema: SuggestTravelPackagesOutputSchema},
  prompt: `You are a travel expert who specializes in creating personalized travel packages.

  Based on the user's destination and duration preferences, suggest a few travel packages that would be suitable for them.  The packages should include a name, description, price, and image URL. Return the results as a JSON array.

  Destination: {{{destination}}}
  Duration: {{{duration}}}

  Packages:`,
});

const suggestTravelPackagesFlow = ai.defineFlow(
  {
    name: 'suggestTravelPackagesFlow',
    inputSchema: SuggestTravelPackagesInputSchema,
    outputSchema: SuggestTravelPackagesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
