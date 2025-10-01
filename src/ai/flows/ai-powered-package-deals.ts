'use server';

/**
 * @fileOverview Provides AI-powered travel package suggestions based on destination and duration preferences.
 *
 * - suggestTravelPackages - A function that suggests travel packages.
 * - SuggestTravelPackagesInput - The input type for the suggestTravelPackages function.
 * - TravelPackage - The type for a single travel package.
 * - SuggestTravelPackagesOutput - The return type for the suggestTravelPackages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TravelPackageSchema = z.object({
  name: z.string().describe('The name of the travel package.'),
  description: z.string().describe('A detailed description of the travel package, including activities, inclusions (like flights, hotels, tours), and highlights. Use markdown for formatting if needed.'),
  price: z.number().describe('The starting price per person for the travel package.'),
  duration: z.string().describe('The duration of the package (e.g., "7 Days / 6 Nights").'),
  imageUrl: z.string().describe('A relevant, high-quality image URL for the package.'),
  tags: z.array(z.string()).describe('A list of tags that categorize the package (e.g., "Adventure", "Relaxation", "Cultural").'),
});
export type TravelPackage = z.infer<typeof TravelPackageSchema>;


const SuggestTravelPackagesInputSchema = z.object({
  destination: z.string().describe('The desired travel destination (city, country, or landmark).'),
  duration: z.string().describe('The desired duration of the trip (e.g., "3 days", "1 week").'),
});
export type SuggestTravelPackagesInput = z.infer<typeof SuggestTravelPackagesInputSchema>;

const SuggestTravelPackagesOutputSchema = z.object({
  packages: z.array(TravelPackageSchema).describe('A list of 3-4 suggested travel packages.'),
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

  Based on the user's destination and duration preferences, suggest 3-4 diverse travel packages that would be suitable for them.
  For each package, provide a catchy name, a detailed description of activities and inclusions, a realistic price per person, the duration, a relevant image URL, and a few descriptive tags.
  Use placeholder images from unsplash.com. Ensure the image URLs are valid.

  Destination: {{{destination}}}
  Duration: {{{duration}}}

  Return the results as a JSON array of packages.
  `,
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
