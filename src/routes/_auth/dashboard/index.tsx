import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/dashboard/")({
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Total Revenue", value: "$45,231.89", trend: "+20.1% from last month" },
          { title: "Subscriptions", value: "+2350", trend: "+180.1% from last month" },
          { title: "Active Now", value: "+573", trend: "+201 since last hour" },
        ].map((card, i) => (
          <div key={i} className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium tracking-tight">{card.title}</h3>
            </div>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.trend}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm h-64 flex items-center justify-center text-muted-foreground italic">
        Recent activity chart placeholder
      </div>
    </div>
  );
}
