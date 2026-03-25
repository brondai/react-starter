import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireGuest } from "@/shared/lib/auth";

export const Route = createFileRoute("/_public/_auth-flow")({
  ...requireGuest("/dashboard"),
  component: AuthFlowLayout,
});

function AuthFlowLayout() {
  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-muted/40 min-h-[calc(100vh-3.5rem)]">
      <div className="w-full max-w-[400px]">
        <Outlet />
      </div>
    </div>
  );
}
