export const mockUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: "2",
    name: "Guest User",
    email: "guest@example.com",
    role: "guest",
    status: "active",
  },
  {
    id: "3",
    name: "Disabled User",
    email: "disabled@example.com",
    role: "user",
    status: "inactive",
  },
] satisfies Array<{
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}>;
