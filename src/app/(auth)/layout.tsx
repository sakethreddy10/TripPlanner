import Link from "next/link";
import { Logo } from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted p-4">
       <div className="absolute top-8 left-8">
            <Link href="/" className="flex items-center space-x-2 text-foreground/80 hover:text-foreground">
                <Logo className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl font-headline">TravelHub</span>
            </Link>
        </div>
      {children}
    </div>
  );
}
