"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { format } from "date-fns"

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
import { MapPin, Users, ArrowRight, PlaneTakeoff } from "lucide-react"
import type { FlightSearchWithReasoningOutput, FlightSearchWithReasoningInput } from "@/ai/flows/flight-search-with-reasoning"

const formSchema = z.object({
  origin: z.string().min(3, "Origin must be at least 3 characters."),
  destination: z.string().min(3, "Destination must be at least 3 characters."),
  departureDate: z.date({ required_error: "Departure date is required." }),
  returnDate: z.date().optional(),
  adults: z.coerce.number().min(1, "At least one adult is required."),
})

type FlightSearchFormProps = {
  setLoading: (loading: boolean) => void;
  setResults: (results: FlightSearchWithReasoningOutput | null) => void;
  searchFlightsAction: (input: FlightSearchWithReasoningInput) => Promise<FlightSearchWithReasoningOutput>;
};

export function FlightSearchForm({ setLoading, setResults, searchFlightsAction }: FlightSearchFormProps) {
  const [isPending, startTransition] = React.useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      origin: "",
      destination: "",
      adults: 1,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    startTransition(async () => {
      const searchInput: FlightSearchWithReasoningInput = {
        ...values,
        departureDate: format(values.departureDate, "yyyy-MM-dd"),
        returnDate: values.returnDate ? format(values.returnDate, "yyyy-MM-dd") : undefined,
      };
      const result = await searchFlightsAction(searchInput);
      setResults(result);
      setLoading(false);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <FormField
              control={form.control}
              name="origin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>From</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="e.g., New York (JFK)" {...field} className="pl-10" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="destination"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>To</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="e.g., London (LHR)" {...field} className="pl-10" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField
            control={form.control}
            name="departureDate"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Departure</FormLabel>
                    <DatePicker date={field.value} setDate={field.onChange} placeholder="Select date" />
                    <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="returnDate"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Return</FormLabel>
                     <DatePicker date={field.value} setDate={field.onChange} placeholder="One-way" />
                    <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="adults"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Passengers</FormLabel>
                <FormControl>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="number" min="1" placeholder="Adults" {...field} className="pl-10" />
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isPending} size="lg">
            {isPending ? "Searching..." : "Search Flights"}
            <PlaneTakeoff className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
