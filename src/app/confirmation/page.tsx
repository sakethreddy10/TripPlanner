"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const type = searchParams.get('type');
    const id = searchParams.get('id');
    const price = searchParams.get('price');

    return (
        <Card className="w-full max-w-lg text-center">
            <CardHeader className="items-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <CardTitle className="text-3xl">Booking Confirmed!</CardTitle>
                <CardDescription>Your booking has been successfully processed.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg text-left space-y-2">
                    <h3 className="font-semibold">Booking Details</h3>
                    <p className="flex justify-between">
                        <span className="text-muted-foreground">Booking Type:</span>
                        <span className="font-medium capitalize">{type || 'N/A'}</span>
                    </p>
                    <p className="flex justify-between">
                        <span className="text-muted-foreground">Reference:</span>
                        <span className="font-medium">{id || 'N/A'}</span>
                    </p>
                     <p className="flex justify-between">
                        <span className="text-muted-foreground">Total Paid:</span>
                        <span className="font-medium">${price || '0.00'}</span>
                    </p>
                </div>
                <p className="text-sm text-muted-foreground">
                    A confirmation email has been sent to your address (simulation).
                </p>
                <Button asChild className="w-full" size="lg">
                    <Link href="/">Back to Home</Link>
                </Button>
            </CardContent>
        </Card>
    );
}

function ConfirmationSkeleton() {
    return (
        <Card className="w-full max-w-lg">
            <CardHeader className="items-center space-y-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-5 w-80" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-12 w-full" />
            </CardContent>
        </Card>
    );
}

export default function ConfirmationPage() {
    return (
        <div className="flex min-h-[70vh] items-center justify-center p-4">
            <Suspense fallback={<ConfirmationSkeleton />}>
                <ConfirmationContent />
            </Suspense>
        </div>
    );
}
