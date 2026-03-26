import { z } from "zod/v3"

export const categoryValues = ["web", "mobile", "internal", "marketing"] as const
export const templateValues = ["clean", "bold", "editorial"] as const
export const stackValues = ["react", "tanstack", "tailwind", "zod", "vitest", "storybook"] as const
export const deliveryValues = ["fast", "balanced", "deliberate"] as const
export const priorityValues = ["low", "medium", "high"] as const

export const projectFormSchema = z.object({
  projectName: z.string().trim().min(3, "Project name is required"),
  teamSize: z.coerce.number().int("Team size must be a whole number").min(1, "Team size is required"),
  budget: z.coerce.number().min(1000, "Budget must be at least 1000"),
  description: z.string().trim().min(20, "Add a short project brief"),
  category: z.enum(categoryValues),
  template: z.enum(templateValues),
  stack: z.array(z.enum(stackValues)).min(1, "Select at least one stack item"),
  delivery: z.enum(deliveryValues),
  priority: z.enum(priorityValues),
  featured: z.boolean(),
  publicListing: z.boolean(),
  notifyTeam: z.boolean(),
  coverImage: z.instanceof(File).nullable(),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>
