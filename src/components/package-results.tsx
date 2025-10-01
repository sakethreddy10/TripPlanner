"use client"

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { SuggestTravelPackagesOutput } from "@/ai/flows/ai-powered-package-deals";
import { Badge } from "./ui/badge";

type PackageResultsProps = {
    data: SuggestTravelPackagesOutput;
}

export default function PackageResults({ data }: PackageResultsProps) {
    if (!data.packages || data.packages.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No Packages Found</h2>
                <p className="text-muted-foreground mt-2">We couldn't generate any packages for your search. Please try a different query.</p>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-center md:text-left font-headline">Suggested Travel Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.packages.map((pkg, index) => (
                    <Card key={index} className="overflow-hidden flex flex-col transition-transform hover:scale-105 hover:shadow-xl">
                        <div className="relative h-48 w-full">
                            <Image
                                src={pkg.imageUrl}
                                alt={pkg.name}
                                fill
                                className="object-cover"
                            />
                             <div className="absolute top-2 right-2 bg-background/80 text-foreground text-xs font-bold py-1 px-2 rounded-full">{pkg.duration}</div>
                        </div>
                        <CardHeader>
                            <CardTitle>{pkg.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <p className="text-muted-foreground text-sm">{pkg.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {pkg.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                             <p className="text-xl font-bold">${pkg.price}<span className="text-sm font-normal text-muted-foreground">/person</span></p>
                            <Button asChild>
                                <Link href={`/booking?type=package&id=${encodeURIComponent(pkg.name)}&price=${pkg.price}`}>Book Now</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
