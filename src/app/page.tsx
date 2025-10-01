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
import type { FlightWithDetails } from "@/ai/flows/flight-search-with-reasoning";
import type { SuggestTravelPackagesOutput } from "@/ai/flows/ai-powered-package-deals";
import type { Hotel } from "@/lib/types";
import { Plane, BedDouble, Package, Building, Send } from "lucide-react";

type SearchResults = { flightOptions: FlightWithDetails[] } | SuggestTravelPackagesOutput | { hotels: Hotel[] };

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
      <section className="relative h-[500px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Your Story Starts Here</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">Discover and book flights, hotels, and packages for your next adventure.</p>
            <Card className="p-2 sm:p-4 bg-white/10 backdrop-blur-sm border-white/20 max-w-5xl mx-auto">
              <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-transparent mb-4">
                  <TabsTrigger value="flights" className="text-white data-[state=active]:bg-white/90 data-[state=active]:text-primary"><Plane className="mr-2 h-4 w-4" /> Flights</TabsTrigger>
                  <TabsTrigger value="hotels" className="text-white data-[state=active]:bg-white/90 data-[state=active]:text-primary"><BedDouble className="mr-2 h-4 w-4" /> Hotels</TabsTrigger>
                  <TabsTrigger value="packages" className="text-white data-[state=active]:bg-white/90 data-[state=active]:text-primary"><Package className="mr-2 h-4 w-4" /> Packages</TabsTrigger>
                   <TabsTrigger value="homestays" className="text-white data-[state=active]:bg-white/90 data-[state=active]:text-primary"><Building className="mr-2 h-4 w-4" /> Homestays</TabsTrigger>
                </TabsList>
                <TabsContent value="flights" className="pt-4">
                  <FlightSearchForm setLoading={setLoading} setResults={(data) => handleSetResults(data ? { flightOptions: data } : null)} searchFlightsAction={searchFlights} />
                </TabsContent>
                <TabsContent value="hotels" className="pt-4">
                  <HotelSearchForm setLoading={setLoading} setResults={(data) => handleSetResults(data ? { hotels: data } : null)} />
                </TabsContent>
                <TabsContent value="packages" className="pt-4">
                  <PackageSearchForm setLoading={setLoading} setResults={handleSetResults} searchPackagesAction={searchPackages} />
                </TabsContent>
                 <TabsContent value="homestays" className="pt-4">
                  <div className="text-center p-8 text-white">
                    <h3 className="text-2xl font-bold">Coming Soon</h3>
                    <p>Our homestays portal is under construction. Stay tuned for cozy and affordable stays!</p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </section>

      <section className="container min-h-[400px] pb-16">
        {loading && <LoadingSkeleton />}
        {!loading && results && (
          <>
            {activeTab === 'flights' && 'flightOptions' in results && <FlightResults data={{flightOptions: results.flightOptions}} />}
            {activeTab === 'hotels' && 'hotels' in results && <HotelResults data={results.hotels} />}
            {activeTab === 'packages' && 'packages' in results && <PackageResults data={results} />}
          </>
        )}
         {!loading && !results && (
           <div className="text-center text-muted-foreground pt-8">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Search to discover</h2>
            <p>Your travel results will appear here.</p>
           </div>
         )}
      </section>

      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Get the best deals delivered to your inbox</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">Sign up for our newsletter and we'll send you the best deals on flights, hotels, and packages.</p>
          <div className="flex max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-l-md border border-r-0 focus:outline-none focus:ring-2 focus:ring-primary"/>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-r-md hover:bg-primary/90 transition-colors flex items-center gap-2">
              <Send className="h-4 w-4" />
              Subscribe
            </button>
          </div>
        </div>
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
