export const mockRoles = [
  { id: "1", name: "Admin", description: "Full system access", permissions: ["all"] },
  {
    id: "2",
    name: "Editor",
    description: "Can edit content",
    permissions: ["edit_content"],
  },
  {
    id: "3",
    name: "Viewer",
    description: "Read-only access",
    permissions: ["view_only"],
  },
] satisfies Array<{
  id: string;
  name: string;
  description: string;
  permissions: string[];
}>;
