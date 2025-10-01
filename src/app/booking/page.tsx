"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Plane, BedDouble, Package } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

function BookingContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const type = searchParams.get('type')
    const id = searchParams.get('id')
    const price = searchParams.get('price')

    const getIcon = () => {
        switch (type) {
            case 'flight': return <Plane className="h-6 w-6 text-primary" />;
            case 'hotel': return <BedDouble className="h-6 w-6 text-primary" />;
            case 'package': return <Package className="h-6 w-6 text-primary" />;
            default: return null;
        }
    }

    const getTitle = () => {
        switch (type) {
            case 'flight': return `Flight ${id}`;
            case 'hotel': return `Hotel Booking`;
            case 'package': return `Package: ${id}`;
            default: return 'Your Booking';
        }
    }

    const handleConfirmBooking = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/confirmation?type=${type}&id=${id}&price=${price}`);
    }

    if (!type || !id || !price) {
        return (
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Invalid Booking</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The booking details are missing. Please go back and select an item to book.</p>
                </CardContent>
                <CardFooter>
                    <Button asChild><Link href="/">Go Home</Link></Button>
                </CardFooter>
            </Card>
        )
    }

    return (
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Confirm and Pay</CardTitle>
                        <CardDescription>Enter your details to complete the booking.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="booking-form" onSubmit={handleConfirmBooking} className="space-y-6">
                             <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" placeholder="John Doe" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="john@example.com" required />
                            </div>
                             <div className="space-y-2">
                                <Label>Payment Details (Simulation)</Label>
                                <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="card-number">Card Number</Label>
                                        <Input id="card-number" placeholder="**** **** **** 1234" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="expiry">Expiry</Label>
                                            <Input id="expiry" placeholder="MM/YY" />
                                        </div>
                                         <div className="space-y-2">
                                            <Label htmlFor="cvc">CVC</Label>
                                            <Input id="cvc" placeholder="123" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
            
            <div className="lg:col-span-1">
                <Card className="sticky top-24">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            {getIcon()}
                            <CardTitle className="text-xl">Booking Summary</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div>
                            <p className="text-sm text-muted-foreground">Item</p>
                            <p className="font-semibold">{getTitle()}</p>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center text-lg font-bold">
                            <span>Total</span>
                            <span>${price}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button type="submit" form="booking-form" className="w-full" size="lg">Confirm Booking</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}

function BookingSkeleton() {
    return (
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
                <Skeleton className="h-12 w-1/2" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-64 w-full" />
            </div>
            <div className="lg:col-span-1">
                <Skeleton className="h-80 w-full" />
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (
        <div className="container py-12">
            <Suspense fallback={<BookingSkeleton />}>
                <BookingContent />
            </Suspense>
        </div>
    )
}
