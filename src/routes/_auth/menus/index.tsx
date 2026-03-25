import { createFileRoute } from "@tanstack/react-router"
import { useMenus } from "./-service/query";
import { Button } from "@/shared/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/_auth/menus/")({
  component: MenusPage,
});

function MenusPage() {
  const { data: menus, isLoading, error } = useMenus();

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
        <p>Failed to load menus. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Menus</h1>
          <p className="text-muted-foreground">Configure application navigation and menu items.</p>
        </div>
        <Button size="sm">Add Menu Item</Button>
      </div>

      <div className="border rounded-lg bg-background">
        <div className="p-4 bg-muted/30 border-b">
          <h3 className="text-sm font-semibold">Sidebar Navigation Structure</h3>
        </div>
        <div className="divide-y">
          {menus?.map((menu) => (
            <div key={menu.id} className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-4 w-4 rounded-full bg-primary/20" />
                <div>
                  <div className="font-medium">{menu.label}</div>
                  <div className="text-xs text-muted-foreground font-mono">{menu.path}</div>
                </div>
              </div>
              <div className="text-sm">
                {menu.parentId ? (
                  <span className="text-muted-foreground italic">Child of {menu.parentId}</span>
                ) : (
                  <span className="text-primary font-medium">Root Level</span>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">Move</Button>
                <Button variant="ghost" size="sm">Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
