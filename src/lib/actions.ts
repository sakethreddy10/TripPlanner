"use server";

import {
  flightSearchWithReasoning,
  FlightSearchWithReasoningInput,
  FlightSearchWithReasoningOutput,
} from "@/ai/flows/flight-search-with-reasoning";
import {
  suggestTravelPackages,
  SuggestTravelPackagesInput,
  SuggestTravelPackagesOutput,
} from "@/ai/flows/ai-powered-package-deals";

export async function searchFlights(
  input: FlightSearchWithReasoningInput
): Promise<FlightSearchWithReasoningOutput> {
  try {
    const results = await flightSearchWithReasoning(input);
    if (!results.flightOptions) {
      results.flightOptions = [];
    }
    return results;
  } catch (error) {
    console.error("Error in searchFlights action:", error);
    return { flightOptions: [] };
  }
}

export async function searchPackages(
  input: SuggestTravelPackagesInput
): Promise<SuggestTravelPackagesOutput> {
  try {
    const results = await suggestTravelPackages(input);
     if (!results.packages) {
      results.packages = [];
    }
    return results;
  } catch (error) {
    console.error("Error in searchPackages action:", error);
    return { packages: [] };
  }
}
