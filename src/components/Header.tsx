import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Home, Info, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <Calendar className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">EventHub</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-foreground/80">
              <Home className="h-4 w-4 mr-1 inline" />
              Home
            </Link>
            <Link href="/events" className="transition-colors hover:text-foreground/80">
              Events
            </Link>
            <Link href="/about" className="transition-colors hover:text-foreground/80">
              <Info className="h-4 w-4 mr-1 inline" />
              About
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground/80">
              <Mail className="h-4 w-4 mr-1 inline" />
              Contact
            </Link>
          </nav>
        </div>
        <Button variant="outline" size="sm" className="ml-auto">
          Sign In
        </Button>
      </div>
    </header>
  );
}