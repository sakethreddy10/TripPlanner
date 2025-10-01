"use client";

import * as React from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { searchFlights, searchPackages } from "@/lib/actions";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FlightSearchForm } from "@/components/flight-search-form";
import { PackageSearchForm } from "@/components/package-search-form";
import { HotelSearchForm, MOCK_HOTELS } from "@/components/hotel-search-form";
import FlightResults from "@/components/flight-results";
import PackageResults from "@/components/package-results";
import HotelResults from "@/components/hotel-results";
import { Skeleton } from "@/components/ui/skeleton";
import type { FlightSearchWithReasoningOutput } from "@/ai/flows/flight-search-with-reasoning";
import type { SuggestTravelPackagesOutput } from "@/ai/flows/ai-powered-package-deals";
import type { Hotel } from "@/lib/types";
import { Plane, BedDouble, Package } from "lucide-react";

type SearchResults = FlightSearchWithReasoningOutput | SuggestTravelPackagesOutput | { hotels: Hotel[] };

export default function Home() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "flights";
  const [activeTab, setActiveTab] = React.useState(initialTab);
  const [results, setResults] = React.useState<SearchResults | null>(null);
  const [loading, setLoading] = React.useState(false);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  const handleSetResults = (data: SearchResults | null) => {
    setResults(data);
  };

  return (
    <div className="flex flex-col gap-8">
      <section className="relative h-[400px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl font-headline">
            Your Journey Begins Here
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Find the best deals on flights, hotels, and holiday packages.
          </p>
        </div>
      </section>

      <section className="container -mt-32 relative z-20">
        <Card className="p-4 md:p-6 shadow-2xl">
          <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted/50">
              <TabsTrigger value="flights"><Plane className="mr-2 h-4 w-4" /> Flights</TabsTrigger>
              <TabsTrigger value="hotels"><BedDouble className="mr-2 h-4 w-4" /> Hotels</TabsTrigger>
              <TabsTrigger value="packages"><Package className="mr-2 h-4 w-4" /> Packages</TabsTrigger>
            </TabsList>
            <TabsContent value="flights" className="pt-4">
              <FlightSearchForm setLoading={setLoading} setResults={handleSetResults} searchFlightsAction={searchFlights} />
            </TabsContent>
            <TabsContent value="hotels" className="pt-4">
              <HotelSearchForm setLoading={setLoading} setResults={(data) => handleSetResults(data ? { hotels: data } : null)} />
            </TabsContent>
            <TabsContent value="packages" className="pt-4">
              <PackageSearchForm setLoading={setLoading} setResults={handleSetResults} searchPackagesAction={searchPackages} />
            </TabsContent>
          </Tabs>
        </Card>
      </section>

      <section className="container min-h-[400px] pb-16">
        {loading && <LoadingSkeleton />}
        {!loading && results && (
          <>
            {activeTab === 'flights' && 'flightOptions' in results && <FlightResults data={results} />}
            {activeTab === 'hotels' && 'hotels' in results && <HotelResults data={results.hotels} />}
            {activeTab === 'packages' && 'packages' in results && <PackageResults data={results} />}
          </>
        )}
         {!loading && !results && activeTab === 'hotels' && (
           <div className="text-center text-muted-foreground pt-8">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Welcome to Hotel Search</h2>
            <p>Click "Search" to see a list of our finest partner hotels.</p>
           </div>
         )}
      </section>
    </div>
  );
}

const LoadingSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-10 w-1/3" />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="p-4 space-y-4">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-10 w-1/3 ml-auto" />
        </Card>
      ))}
    </div>
  </div>
);
