export const mockMenus = [
  { id: "1", label: "Dashboard", path: "/dashboard", icon: "LayoutDashboard" },
  { id: "2", label: "User Management", path: "/users", icon: "Users" },
  { id: "3", label: "System Settings", path: "/settings", icon: "Settings" },
] satisfies Array<{
  id: string;
  label: string;
  path: string;
  icon?: string;
  parentId?: string;
}>;
