import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/shared/components/ui/button";

export const Route = createFileRoute("/_public/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/40">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl/none">
                Build your next SaaS <br /> Faster than ever
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                The ultimate React starter with TanStack Router, TanStack Query, 
                and polished Tailwind UI components.
              </p>
            </div>
            <div className="space-x-4">
              <Button size="lg" asChild>
                <Link to="/signup">Get Started Free</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/forms">Open Form Lab</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { 
                title: "File-based Routing", 
                description: "Type-safe routing powered by TanStack Router for the best DX." 
              },
              { 
                title: "Modern API Layer", 
                description: "Centralized Ky instances and TanStack Query v5 for seamless data fetching." 
              },
              { 
                title: "Token-based Theming", 
                description: "Beautiful UI components from shadcn/ui with complete control over tokens." 
              },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
