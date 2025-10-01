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
import { MapPin, Users, ArrowRight, PlaneTakeoff, Plus, Minus } from "lucide-react"
import type { FlightSearchWithReasoningOutput, FlightSearchWithReasoningInput } from "@/ai/flows/flight-search-with-reasoning"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Separator } from "./ui/separator"
import { cn } from "@/lib/utils"

const formSchema = z.object({
  origin: z.string().min(3, "Origin must be at least 3 characters."),
  destination: z.string().min(3, "Destination must be at least 3 characters."),
  departureDate: z.date({ required_error: "Departure date is required." }),
  returnDate: z.date().optional(),
  adults: z.coerce.number().min(1, "At least one adult is required."),
  children: z.coerce.number().min(0),
  infants: z.coerce.number().min(0),
})

type FlightSearchFormProps = {
  setLoading: (loading: boolean) => void;
  setResults: (results: FlightSearchWithReasoningOutput | null) => void;
  searchFlightsAction: (input: FlightSearchWithReasoningInput) => Promise<FlightSearchWithReasoningOutput>;
};

export function FlightSearchForm({ setLoading, setResults, searchFlightsAction }: FlightSearchFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const [origin, setOrigin] = React.useState("");
  const [destination, setDestination] = React.useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      origin: "",
      destination: "",
      adults: 1,
      children: 0,
      infants: 0,
    },
  })

  const totalPassengers = form.watch("adults") + form.watch("children") + form.watch("infants");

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

  const swapLocations = () => {
    const currentOrigin = form.getValues("origin");
    const currentDestination = form.getValues("destination");
    form.setValue("origin", currentDestination);
    form.setValue("destination", currentOrigin);
    setOrigin(currentDestination);
    setDestination(currentOrigin);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-0 md:flex md:items-end md:gap-2 bg-white p-4 rounded-lg shadow-lg">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FormField
            control={form.control}
            name="origin"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">From</FormLabel>
                <FormControl>
                  <Input placeholder="New York" {...field} className="text-lg font-semibold border-0 border-b-2 rounded-none px-0 focus-visible:ring-0" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="relative flex items-center justify-center">
             <Button type="button" variant="ghost" size="icon" className="rounded-full bg-background hover:bg-primary hover:text-white -mt-4 lg:mt-0" onClick={swapLocations}>
                <ArrowRight className="h-4 w-4 transform transition-transform rotate-90 lg:rotate-0" />
            </Button>
          </div>
          
          <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">To</FormLabel>
                <FormControl>
                  <Input placeholder="London" {...field} className="text-lg font-semibold border-0 border-b-2 rounded-none px-0 focus-visible:ring-0" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-2">
            <FormField
              control={form.control}
              name="departureDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500">Departure</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} placeholder="Select date" className="border-0 border-b-2 rounded-none px-0 text-left w-full focus-visible:ring-0" />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="returnDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500">Return</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} placeholder="One-way" className="border-0 border-b-2 rounded-none px-0 text-left w-full focus-visible:ring-0" />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <div className="space-y-2 cursor-pointer">
                <p className="text-sm text-gray-500">Passengers</p>
                <p className="text-lg font-semibold">{totalPassengers} Traveller(s)</p>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                <div className="space-y-2">
                    <h4 className="font-medium leading-none">Passengers</h4>
                    <p className="text-sm text-muted-foreground">Select number of passengers</p>
                </div>
                <Separator />
                <FormField
                    control={form.control}
                    name="adults"
                    render={({ field }) => (
                        <FormItem className="flex justify-between items-center">
                            <div>
                                <FormLabel>Adults</FormLabel>
                                <p className="text-sm text-muted-foreground">Ages 13 or above</p>
                            </div>
                            <FormControl>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(Math.max(1, field.value - 1))}><Minus className="h-4 w-4" /></Button>
                                    <Input {...field} className="w-12 text-center" readOnly />
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(field.value + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="children"
                    render={({ field }) => (
                        <FormItem className="flex justify-between items-center">
                            <div>
                                <FormLabel>Children</FormLabel>
                                <p className="text-sm text-muted-foreground">Ages 2-12</p>
                            </div>
                            <FormControl>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(Math.max(0, field.value - 1))}><Minus className="h-4 w-4" /></Button>
                                    <Input {...field} className="w-12 text-center" readOnly />
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(field.value + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="infants"
                    render={({ field }) => (
                        <FormItem className="flex justify-between items-center">
                            <div>
                                <FormLabel>Infants</FormLabel>
                                <p className="text-sm text-muted-foreground">Under 2</p>
                            </div>
                            <FormControl>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(Math.max(0, field.value - 1))}><Minus className="h-4 w-4" /></Button>
                                    <Input {...field} className="w-12 text-center" readOnly />
                                    <Button variant="outline" size="icon" type="button" onClick={() => field.onChange(field.value + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </FormControl>
                        </FormItem>
                    )}
                />
                </div>
            </PopoverContent>
          </Popover>
        </div>
        <Button type="submit" disabled={isPending} size="lg" className="w-full lg:w-auto text-lg rounded-full">
          {isPending ? "Searching..." : "Search"}
        </Button>
      </form>
    </Form>
  )
}
