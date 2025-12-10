import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout>
      <div className="container py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight">About EventHub</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We're passionate about connecting people through amazing events. Our platform makes it easy
            for organizers to create memorable experiences and for attendees to discover events that
            matter to them.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="text-center">
            <h3 className="text-lg font-semibold">Our Mission</h3>
            <p className="mt-2 text-muted-foreground">
              To democratize event organization and make it accessible to everyone, from local meetups
              to global conferences.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold">Our Vision</h3>
            <p className="mt-2 text-muted-foreground">
              A world where anyone can organize or attend events that inspire, educate, and connect
              communities.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold">Our Values</h3>
            <p className="mt-2 text-muted-foreground">
              Transparency, inclusivity, and innovation drive everything we do. We believe in building
              tools that empower people.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}