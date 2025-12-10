import Image from "next/image";

import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Discover Amazing{" "}
              <span className="text-primary">Events</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Connect with communities, learn new skills, and create unforgettable experiences.
              Find events that match your interests and passions.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" className="px-8">
                Browse Events
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Create Event
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose EventHub?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to organize and attend incredible events.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">Easy Scheduling</h3>
                <p className="mt-2 text-muted-foreground">
                  Create and manage events with our intuitive interface.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">Community Focused</h3>
                <p className="mt-2 text-muted-foreground">
                  Connect with like-minded people and build lasting relationships.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">Lightning Fast</h3>
                <p className="mt-2 text-muted-foreground">
                  Modern technology for instant event discovery and registration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of event organizers and attendees on EventHub.
            </p>
            <Button size="lg" className="mt-8 px-8">
              Sign Up Today
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
