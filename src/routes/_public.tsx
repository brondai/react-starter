import {
  createFileRoute,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { Button } from "@/shared/components/ui/button";
import { ThemeToggle } from "@/shared/components/ui/theme-toggle";

/**
 * Public Layout Group.
 *
 * - Shared layout for all public/guest pages.
 * - Marketing Header & Footer.
 * - Centered container for auth-specific pages.
 */
export const Route = createFileRoute("/_public")({
  component: PublicLayout,
});

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Marketing Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-14 items-center justify-between px-6">
          <div className="flex items-center gap-6 md:gap-10">
            <Link to="/" className="flex items-center space-x-2">
              <span className="font-bold inline-block">
                {import.meta.env.VITE_APP_NAME || "React Starter"}
              </span>
            </Link>
            <nav className="flex gap-6">
              <Link
                to="/"
                className="text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60 [&.active]:text-foreground"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60 [&.active]:text-foreground"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60 [&.active]:text-foreground"
              >
                Contact
              </Link>
              <Link
                to="/forms"
                className="text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60 [&.active]:text-foreground"
              >
                Forms
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:px-8 md:py-0">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-6">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by {import.meta.env.VITE_COMPANY_NAME || "Antigravity"}.
          </p>
        </div>
      </footer>
    </div>
  );
}
