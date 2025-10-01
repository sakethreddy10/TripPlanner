"use client"

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Info, Plane, Clock, Landmark } from "lucide-react";
import type { FlightWithDetails } from "@/ai/flows/flight-search-with-reasoning";

type FlightResultsProps = {
    data: {
        flightOptions: FlightWithDetails[];
        nearbyAirportsConsidered?: string[];
        flexibleDatesUsed?: boolean;
        alternativeRoutesSuggested?: string[];
    };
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
                    <Card key={index} className="transition-shadow hover:shadow-lg">
                        <div className="p-4 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                            <div className="md:col-span-2 flex items-center gap-4">
                                <Plane className="h-8 w-8 text-primary"/>
                                <div>
                                    <p className="font-semibold text-lg">{flight.airline}</p>
                                    <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                                </div>
                            </div>

                            <div className="md:col-span-3 flex items-center justify-between">
                                <div className="text-center">
                                    <p className="font-semibold text-xl">{flight.departureTime}</p>
                                    <p className="text-sm font-bold text-muted-foreground">{flight.origin}</p>
                                </div>
                                <div className="flex-1 text-center px-4">
                                    <p className="text-sm text-muted-foreground">{flight.duration}</p>
                                    <div className="flex items-center w-full">
                                        <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                                        <div className="flex-1 border-b-2 border-dotted"></div>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground -ml-1" />
                                    </div>
                                    <p className="text-xs text-primary font-semibold">{flight.stops} Stop(s)</p>
                                </div>
                                <div className="text-center">
                                    <p className="font-semibold text-xl">{flight.arrivalTime}</p>
                                    <p className="text-sm font-bold text-muted-foreground">{flight.destination}</p>
                                </div>
                            </div>
                            
                            <div className="md:col-span-1 flex flex-col items-end gap-2 text-right">
                                <p className="text-2xl font-bold">${flight.price}</p>
                                <Button asChild className="w-full md:w-auto">
                                    <Link href={`/booking?type=flight&id=${flight.flightNumber}&price=${flight.price}`}>Book Now</Link>
                                </Button>
                            </div>
                        </div>
                        {flight.layover && (
                             <div className="bg-muted/50 p-2 px-4 border-t text-sm text-muted-foreground flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                Layover: {flight.layover}
                             </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    )
}
