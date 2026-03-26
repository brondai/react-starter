import { createFileRoute, Link, Outlet, useRouter } from "@tanstack/react-router";
import { requireAuth } from "@/shared/lib/auth";
import { useAuth } from "@/shared/contexts/auth-context";
import { ThemeToggle } from "@/shared/components/ui/theme-toggle";

export const Route = createFileRoute("/_auth")({
  ...requireAuth(),
  component: AuthLayout,
});

function AuthLayout() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.navigate({ to: "/login" });
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="w-64 border-r hidden md:block p-4">
        <h2 className="font-bold text-lg mb-6">Internal System</h2>
        <nav className="space-y-1">
          <Link
            to="/dashboard"
            className="flex items-center p-2 rounded text-sm hover:bg-muted transition-colors [&.active]:bg-accent [&.active]:font-medium"
          >
            Dashboard
          </Link>
          <div className="pt-4 pb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            User Management
          </div>
          <Link
            to="/users"
            className="flex items-center p-2 rounded text-sm hover:bg-muted transition-colors [&.active]:bg-accent [&.active]:font-medium"
          >
            Users
          </Link>
          <Link
            to="/roles"
            className="flex items-center p-2 rounded text-sm hover:bg-muted transition-colors [&.active]:bg-accent [&.active]:font-medium"
          >
            Role Setup
          </Link>
          <Link
            to="/menus"
            className="flex items-center p-2 rounded text-sm hover:bg-muted transition-colors [&.active]:bg-accent [&.active]:font-medium"
          >
            Menu Setup
          </Link>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b flex items-center justify-between px-6">
          <span className="font-medium">Dashboard</span>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <span className="text-sm text-muted-foreground">
              {user?.name || "User"}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
