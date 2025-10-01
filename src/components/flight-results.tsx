"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Info, Plane } from "lucide-react";
import type { FlightSearchWithReasoningOutput } from "@/ai/flows/flight-search-with-reasoning";

type FlightResultsProps = {
    data: FlightSearchWithReasoningOutput;
}

export default function FlightResults({ data }: FlightResultsProps) {
    if (!data.flightOptions || data.flightOptions.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Flights Found</h2>
                <p className="text-muted-foreground mt-2">We couldn't find any flights for your search. Please try different dates or locations.</p>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-center md:text-left font-headline">Available Flights</h2>

            {(data.nearbyAirportsConsidered?.length || data.flexibleDatesUsed || data.alternativeRoutesSuggested?.length) && (
                <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>AI Search Insights</AlertTitle>
                    <AlertDescription>
                        <ul className="list-disc list-inside space-y-1 mt-2">
                            {data.flexibleDatesUsed && <li>Flexible dates were used to find better options.</li>}
                            {data.nearbyAirportsConsidered && data.nearbyAirportsConsidered.length > 0 && <li>Considered nearby airports: {data.nearbyAirportsConsidered.join(', ')}.</li>}
                            {data.alternativeRoutesSuggested && data.alternativeRoutesSuggested.length > 0 && <li>Suggested alternative routes: {data.alternativeRoutesSuggested.join(', ')}.</li>}
                        </ul>
                    </AlertDescription>
                </Alert>
            )}
            
            <div className="space-y-4">
                {data.flightOptions.map((flight, index) => (
                    <Card key={index} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 transition-shadow hover:shadow-md">
                        <div className="flex items-center gap-4 flex-1">
                            <Plane className="h-8 w-8 text-primary"/>
                            <div>
                                <p className="font-semibold text-lg">{flight.airline}</p>
                                <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-center my-4 md:my-0 flex-1">
                            <div>
                                <p className="font-semibold text-lg">{flight.departureTime}</p>
                                <p className="text-sm text-muted-foreground">{flight.origin}</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground"/>
                            <div>
                                <p className="font-semibold text-lg">{flight.arrivalTime}</p>
                                <p className="text-sm text-muted-foreground">{flight.destination}</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2 ml-auto">
                            <p className="text-2xl font-bold">${flight.price}</p>
                            <Button asChild>
                                <Link href={`/booking?type=flight&id=${flight.flightNumber}&price=${flight.price}`}>Book Now</Link>
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
