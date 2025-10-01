"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { DatePicker } from "@/components/date-picker"
import { MapPin, Users, BedDouble } from "lucide-react"
import type { Hotel } from "@/lib/types"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export const MOCK_HOTELS: Hotel[] = [
    { id: '1', name: 'Grand Hyatt Resort', description: 'A luxurious stay with ocean views and world-class amenities.', price: 350, rating: 4.8, image: PlaceHolderImages.find(p => p.id === 'hotel-1')! },
    { id: '2', name: 'The Urban Loft', description: 'Chic and modern hotel in the heart of the city.', price: 220, rating: 4.5, image: PlaceHolderImages.find(p => p.id === 'hotel-2')! },
    { id: '3', name: 'Lakeside Serenity Inn', description: 'A peaceful retreat by the lake, perfect for relaxation.', price: 180, rating: 4.7, image: PlaceHolderImages.find(p => p.id === 'hotel-3')! },
    { id: '4', name: 'The Continental', description: 'Elegant, timeless, with impeccable service.', price: 450, rating: 4.9, image: PlaceHolderImages.find(p => p.id === 'hotel-4')! },
];

const formSchema = z.object({
  destination: z.string().min(3, "Destination must be at least 3 characters."),
  checkInDate: z.date({ required_error: "Check-in date is required." }),
  checkOutDate: z.date({ required_error: "Check-out date is required." }),
  guests: z.coerce.number().min(1, "At least one guest is required."),
})

type HotelSearchFormProps = {
  setLoading: (loading: boolean) => void;
  setResults: (results: Hotel[] | null) => void;
};

export function HotelSearchForm({ setLoading, setResults }: HotelSearchFormProps) {
  const [isPending, startTransition] = React.useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "Anywhere",
      guests: 2,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    startTransition(() => {
        setTimeout(() => {
            setResults(MOCK_HOTELS);
            setLoading(false);
        }, 1000);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Destination</FormLabel>
                <FormControl>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="e.g., Paris" {...field} className="pl-10" />
                </div>
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField
            control={form.control}
            name="checkInDate"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Check-in</FormLabel>
                    <DatePicker date={field.value} setDate={field.onChange} placeholder="Select date" />
                    <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="checkOutDate"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Check-out</FormLabel>
                     <DatePicker date={field.value} setDate={field.onChange} placeholder="Select date" />
                    <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Guests</FormLabel>
                <FormControl>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="number" min="1" placeholder="Number of guests" {...field} className="pl-10" />
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isPending} size="lg">
            {isPending ? "Searching..." : "Search Hotels"}
            <BedDouble className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
