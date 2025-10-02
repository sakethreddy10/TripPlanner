"use client";

import * as React from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { searchFlights, searchPackages } from "@/lib/actions";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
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
import { Plane, BedDouble, Package, Building, Send, Compass, Star } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SearchResults = { flightOptions: FlightWithDetails[] } | SuggestTravelPackagesOutput | { hotels: Hotel[] };

export default function Home() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "flights";
  const [activeTab, setActiveTab] = React.useState(initialTab);
  const [results, setResults] = React.useState<SearchResults | null>(null);
  const [loading, setLoading] = React.useState(false);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  const discoveryDestinations = [
    PlaceHolderImages.find(p => p.id === 'discovery-1'),
    PlaceHolderImages.find(p => p.id === 'discovery-2'),
    PlaceHolderImages.find(p => p.id === 'discovery-3'),
    PlaceHolderImages.find(p => p.id === 'discovery-4'),
  ].filter(Boolean);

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
        {loading ? (
            <LoadingAnimation />
        ) : results ? (
          <div className="animate-fade-in-up">
            {activeTab === 'flights' && 'flightOptions' in results && <FlightResults data={{flightOptions: results.flightOptions}} />}
            {activeTab === 'hotels' && 'hotels' in results && <HotelResults data={results.hotels} />}
            {activeTab === 'packages' && 'packages' in results && <PackageResults data={results} />}
          </div>
        ) : (
           <div className="flex h-[400px] flex-col items-center justify-center text-center text-muted-foreground">
            <Plane className="w-16 h-16 mb-4 text-primary/30" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">Search to discover</h2>
            <p>Your travel results will appear here.</p>
           </div>
         )}
      </section>

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">Popular Destinations</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explore our handpicked selection of the world&apos;s most stunning locations</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {discoveryDestinations.map((dest) => (
              dest &&
              <Card key={dest.id} className="overflow-hidden group transition-shadow hover:shadow-xl flex flex-col">
                  <div className="relative h-64 w-full">
                      <Image
                          src={dest.imageUrl}
                          alt={dest.description}
                          data-ai-hint={dest.imageHint}
                          fill
                          className="object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge variant="default" className="bg-black/60 text-white border-none backdrop-blur-sm flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {dest.rating?.toFixed(1)}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge variant="destructive" className="bg-accent text-accent-foreground border-none">
                          {dest.discount}% OFF
                        </Badge>
                      </div>
                  </div>
                  <CardHeader>
                      <CardTitle className="text-xl">{dest.description}</CardTitle>
                      <p className="text-sm text-muted-foreground pt-1">{dest.subtext}</p>
                  </CardHeader>
                  <CardContent className="flex-grow"></CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Starting from</p>
                      <p className="text-lg font-bold text-foreground">₹{dest.price}</p>
                    </div>
                    <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">View Details</Button>
                  </CardFooter>
              </Card>
            ))}
          </div>
        </div>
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

const LoadingAnimation = () => (
    <div className="flex flex-col items-center justify-center h-[400px]">
        <div className="relative">
            <Plane className="w-24 h-24 text-primary animate-fly" />
        </div>
        <p className="mt-4 text-lg font-semibold text-muted-foreground animate-pulse">Searching for the best deals...</p>
    </div>
);
