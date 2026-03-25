import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="container mx-auto py-12 px-6 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">About React Starter</h1>
        <p className="text-xl text-muted-foreground">
          A production-ready foundation for your next scalable web application.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            We believe that starting a new project shouldn't mean reinveting the wheel. 
            React Starter provides a curated set of tools and patterns that let you 
            focus on your unique features from day one.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">The Tech Stack</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>React 19 with Vite</li>
            <li>TanStack Router for type-safe routing</li>
            <li>TanStack Query for data fetching</li>
            <li>Tailwind CSS 4 for modern styling</li>
            <li>Radix UI & shadcn/ui for accessible components</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
