import Link from "next/link";
import { Logo } from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/50 p-4">
       <div className="absolute top-8 left-8">
            <Link href="/" className="flex items-center space-x-2 text-foreground/80 hover:text-foreground">
                <Logo className="h-6 w-6" />
                <span className="font-bold font-headline">Make Your Trip</span>
            </Link>
        </div>
      {children}
    </div>
  );
}
