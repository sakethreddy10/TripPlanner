"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import type { Hotel } from "@/lib/types";

type HotelResultsProps = {
    data: Hotel[];
}

export default function HotelResults({ data }: HotelResultsProps) {
    if (!data || data.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Hotels Found</h2>
                <p className="text-muted-foreground mt-2">We couldn't find any hotels for your search. Please try a different location.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-center md:text-left font-headline">Available Hotels</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((hotel) => (
                    <Card key={hotel.id} className="overflow-hidden flex flex-col transition-transform hover:scale-105 hover:shadow-xl">
                        <div className="relative h-48 w-full">
                            <Image
                                src={hotel.image.imageUrl}
                                alt={hotel.image.description}
                                data-ai-hint={hotel.image.imageHint}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <CardHeader>
                            <CardTitle>{hotel.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground text-sm mb-4">{hotel.description}</p>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1 text-amber-500">
                                    {[...Array(Math.floor(hotel.rating))].map((_, i) => <Star key={i} className="h-4 w-4 fill-current"/>)}
                                    {hotel.rating % 1 !== 0 && <Star className="h-4 w-4 fill-current" style={{clipPath: `inset(0 ${100 - (hotel.rating % 1)*100}% 0 0)`}} />}
                                </div>
                                <span className="text-sm font-semibold">{hotel.rating.toFixed(1)}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                             <p className="text-xl font-bold">${hotel.price}<span className="text-sm font-normal text-muted-foreground">/night</span></p>
                             <Button asChild>
                                <Link href={`/booking?type=hotel&id=${hotel.id}&price=${hotel.price}`}>Book Now</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
