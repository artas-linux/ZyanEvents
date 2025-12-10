import Layout from "@/components/Layout";
import EventCard from "@/components/EventCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

// Mock data - replace with real data later
const events = [
  {
    id: "1",
    title: "Tech Conference 2025",
    description: "Join us for the biggest tech conference of the year featuring cutting-edge talks and workshops.",
    date: "March 15, 2025",
    location: "San Francisco, CA",
    attendees: 500,
    image: "/api/placeholder/400/200"
  },
  {
    id: "2",
    title: "Design Workshop",
    description: "Learn modern design principles and tools from industry experts.",
    date: "April 2, 2025",
    location: "New York, NY",
    attendees: 75,
    image: "/api/placeholder/400/200"
  },
  {
    id: "3",
    title: "Startup Pitch Night",
    description: "Watch innovative startups pitch their ideas to investors and the community.",
    date: "April 10, 2025",
    location: "Austin, TX",
    attendees: 200,
    image: "/api/placeholder/400/200"
  }
];

export default function Events() {
  return (
    <Layout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Discover Events</h1>
          <p className="mt-2 text-muted-foreground">
            Find events that match your interests and passions.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              title={event.title}
              description={event.description}
              date={event.date}
              location={event.location}
              attendees={event.attendees}
              image={event.image}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}