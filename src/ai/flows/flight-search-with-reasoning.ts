'use server';
/**
 * @fileOverview An AI-powered flight search flow that incorporates extra information
 * for optimal search results, such as nearby airports, flexible date options, or alternative routes.
 *
 * - flightSearchWithReasoning - A function that handles the flight search process.
 * - FlightSearchWithReasoningInput - The input type for the flightSearchWithReasoning function.
 * - FlightWithDetails - The type for a single flight option with all details.
 * - FlightSearchWithReasoningOutput - The return type for the flightSearchWithReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlightWithDetailsSchema = z.object({
  flightNumber: z.string().describe('The flight number.'),
  airline: z.string().describe('The airline name.'),
  departureTime: z.string().describe('The departure time (HH:MM).'),
  arrivalTime: z.string().describe('The arrival time (HH:MM).'),
  duration: z.string().describe('The flight duration.'),
  origin: z.string().describe('The origin airport code (e.g., JFK).'),
  destination: z.string().describe('The destination airport code (e.g., LHR).'),
  price: z.number().describe('The price of the flight.'),
  stops: z.number().describe('The number of stops.'),
  layover: z.string().optional().describe('Layover duration and location, if applicable.'),
});
export type FlightWithDetails = z.infer<typeof FlightWithDetailsSchema>;

const FlightSearchWithReasoningInputSchema = z.object({
  origin: z.string().describe('The origin city or airport code.'),
  destination: z.string().describe('The destination city or airport code.'),
  departureDate: z.string().describe('The departure date (YYYY-MM-DD).'),
  returnDate: z.string().optional().describe('The return date (YYYY-MM-DD), optional for one-way flights.'),
  adults: z.number().min(1).describe('The number of adults (18+) traveling.'),
  children: z.number().optional().default(0).describe('The number of children (2-17) traveling.'),
  infants: z.number().optional().default(0).describe('The number of infants (under 2) traveling.'),
});
export type FlightSearchWithReasoningInput = z.infer<typeof FlightSearchWithReasoningInputSchema>;

const FlightSearchWithReasoningOutputSchema = z.object({
  flightOptions: z.array(FlightWithDetailsSchema).describe('An array of flight options, including details like airline, flight number, departure and arrival times, and price.'),
  nearbyAirportsConsidered: z.array(z.string()).optional().describe('Nearby airports considered for origin and destination.'),
  flexibleDatesUsed: z.boolean().optional().describe('Whether flexible dates were used in the search.'),
  alternativeRoutesSuggested: z.array(z.string()).optional().describe('Alternative routes suggested.'),
});
export type FlightSearchWithReasoningOutput = z.infer<typeof FlightSearchWithReasoningOutputSchema>;

export async function flightSearchWithReasoning(input: FlightSearchWithReasoningInput): Promise<FlightSearchWithReasoningOutput> {
  return flightSearchWithReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flightSearchWithReasoningPrompt',
  input: {schema: FlightSearchWithReasoningInputSchema},
  output: {schema: FlightSearchWithReasoningOutputSchema},
  prompt: `You are a flight search expert. The user is looking for flights between {{origin}} and {{destination}} departing on {{departureDate}}{{#if returnDate}} and returning on {{returnDate}}{{/if}}. They have {{adults}} adults traveling{{#if children}}, {{children}} children{{/if}}{{#if infants}}, and {{infants}} infants{{/if}}.

Consider nearby airports, flexible date options (within 3 days), and alternative routes to find the best flight options available.

Return the flight options in a structured JSON format, including airline, flight number, departure and arrival times, and price. Also, indicate if nearby airports were considered, if flexible dates were used, and if alternative routes were suggested.

Output in JSON format. Remember to include data for all required fields in the schema.
`,
});

const flightSearchWithReasoningFlow = ai.defineFlow(
  {
    name: 'flightSearchWithReasoningFlow',
    inputSchema: FlightSearchWithReasoningInputSchema,
    outputSchema: FlightSearchWithReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
