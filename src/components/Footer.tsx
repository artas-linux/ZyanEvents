import { Button } from "@/components/ui/button";
import { Calendar, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Calendar className="h-6 w-6" />
              <span className="font-bold">EventHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The ultimate platform for organizing and attending events.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/events" className="text-muted-foreground hover:text-foreground">Browse Events</a></li>
              <li><a href="/about" className="text-muted-foreground hover:text-foreground">About Us</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-foreground">Contact</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Organizers</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Create Event</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Dashboard</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Analytics</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Connect</h4>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm">
                <Mail className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <MapPin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 EventHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}