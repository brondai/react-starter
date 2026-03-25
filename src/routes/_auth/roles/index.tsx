import { createFileRoute } from "@tanstack/react-router"
import { useRoles } from "./-service/query";
import { Button } from "@/shared/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/_auth/roles/")({
  component: RolesPage,
});

function RolesPage() {
  const { data: roles, isLoading, error } = useRoles();

  if (isLoading) {
    return (
      <div className="h-[400px] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[400px] flex flex-col items-center justify-center space-y-4 text-destructive">
        <AlertCircle className="h-8 w-8" />
        <p>Failed to load roles. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Roles</h1>
          <p className="text-muted-foreground">Define roles and their permissions.</p>
        </div>
        <Button size="sm">Create Role</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {roles?.map((role) => (
          <div key={role.id} className="border rounded-lg p-6 space-y-4 bg-background shadow-sm">
            <div className="flex items-start justify-between">
              <h3 className="font-bold text-lg">{role.name}</h3>
              <span className="text-xs text-muted-foreground">Active Role</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {role.description}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">Permissions</Button>
              <Button variant="ghost" size="sm">Edit</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
