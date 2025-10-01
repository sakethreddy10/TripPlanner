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
import { MapPin, Calendar, PackageSearch } from "lucide-react"
import type { SuggestTravelPackagesInput, SuggestTravelPackagesOutput } from "@/ai/flows/ai-powered-package-deals"

const formSchema = z.object({
  destination: z.string().min(3, "Destination must be at least 3 characters."),
  duration: z.string().min(1, "Duration is required."),
})

type PackageSearchFormProps = {
  setLoading: (loading: boolean) => void;
  setResults: (results: SuggestTravelPackagesOutput | null) => void;
  searchPackagesAction: (input: SuggestTravelPackagesInput) => Promise<SuggestTravelPackagesOutput>;
};

export function PackageSearchForm({ setLoading, setResults, searchPackagesAction }: PackageSearchFormProps) {
    const [isPending, startTransition] = React.useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "",
      duration: "7 days",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    startTransition(async () => {
      const result = await searchPackagesAction(values);
      setResults(result);
      setLoading(false);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Destination</FormLabel>
                <FormControl>
                    <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="e.g., Bali" {...field} className="pl-10" />
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Duration</FormLabel>
                <FormControl>
                    <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="e.g., 7 days" {...field} className="pl-10" />
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isPending} size="lg">
            {isPending ? "Searching..." : "Find Packages"}
            <PackageSearch className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
