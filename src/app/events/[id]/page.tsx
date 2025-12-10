import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

// Mock event data - replace with dynamic data later
const event = {
  id: "1",
  title: "Tech Conference 2025",
  description: "Join us for the biggest tech conference of the year featuring cutting-edge talks and workshops from industry leaders. This three-day event will cover the latest trends in AI, web development, cloud computing, and more.",
  date: "March 15, 2025",
  time: "9:00 AM - 6:00 PM",
  location: "San Francisco Convention Center, San Francisco, CA",
  attendees: 500,
  maxAttendees: 1000,
  price: "Free",
  organizer: "TechEvents Inc.",
  image: "/api/placeholder/800/400",
  tags: ["Technology", "Conference", "Networking"]
};

export default function EventDetail() {
  return (
    <Layout>
      <div className="container py-8">
        {/* Hero Image */}
        <div className="mb-8 aspect-video w-full overflow-hidden rounded-lg bg-muted">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold">{event.title}</h1>
              <p className="mt-2 text-muted-foreground">{event.description}</p>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Event Details</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center">
                  <Calendar className="mr-3 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{event.date}</p>
                    <p className="text-sm text-muted-foreground">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-3 h-5 w-5 text-muted-foreground" />
                  <p>{event.location}</p>
                </div>
                <div className="flex items-center">
                  <Users className="mr-3 h-5 w-5 text-muted-foreground" />
                  <p>{event.attendees} / {event.maxAttendees} attendees</p>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-3 h-5 w-5 text-muted-foreground" />
                  <p>{event.price}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">About the Organizer</h2>
              <p className="text-muted-foreground">{event.organizer}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Register for Event</CardTitle>
                <CardDescription>
                  Secure your spot at this amazing event
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-2xl font-bold">{event.price}</p>
                  <p className="text-sm text-muted-foreground">
                    {event.maxAttendees - event.attendees} spots left
                  </p>
                </div>
                <Button className="w-full" size="lg">
                  Register Now
                </Button>
                <p className="mt-2 text-xs text-muted-foreground text-center">
                  By registering, you agree to our terms and conditions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}