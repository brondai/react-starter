import { createFileRoute } from "@tanstack/react-router"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Briefcase,
  CheckCircle2,
  CircleHelp,
  FileImage,
  Globe2,
  Layers3,
  MonitorSmartphone,
  Rocket,
  Sparkles,
  SquareAsterisk,
  CloudUpload,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { Button } from "@/shared/components/ui/button"
import { Checkbox } from "@/shared/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form"
import { Input } from "@/shared/components/ui/input"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip"
import { Textarea } from "@/shared/components/ui/textarea"
import { toast } from "@/shared/contexts/toast-context"
import {
  priorityValues,
  projectFormSchema,
  stackValues,
  type ProjectFormValues,
} from "./-service/schemas"

export const Route = createFileRoute("/_public/forms/")({
  component: FormPlaygroundPage,
})

const CATEGORY_OPTIONS = [
  {
    value: "web",
    label: "Web app",
    description: "Dashboards, portals, and SaaS products",
    icon: Globe2,
  },
  {
    value: "mobile",
    label: "Mobile app",
    description: "Native-like flows and compact layouts",
    icon: MonitorSmartphone,
  },
  {
    value: "internal",
    label: "Internal tool",
    description: "Ops screens, admin panels, and workflows",
    icon: Briefcase,
  },
  {
    value: "marketing",
    label: "Marketing site",
    description: "Campaign pages and lead capture",
    icon: Sparkles,
  },
] as const

const TEMPLATE_OPTIONS = [
  {
    value: "clean",
    label: "Clean slate",
    description: "Neutral palette with strong whitespace",
    swatchClass: "bg-gradient-to-br from-sky-400 via-cyan-300 to-emerald-200",
  },
  {
    value: "bold",
    label: "Bold launch",
    description: "High-contrast surfaces and sharp accents",
    swatchClass: "bg-gradient-to-br from-fuchsia-500 via-rose-400 to-amber-200",
  },
  {
    value: "editorial",
    label: "Editorial",
    description: "Large type and image-led storytelling",
    swatchClass: "bg-gradient-to-br from-zinc-800 via-zinc-600 to-zinc-300",
  },
] as const

const DELIVERY_OPTIONS = [
  {
    value: "fast",
    label: "Fast",
    description: "Ship the smallest useful version first",
  },
  {
    value: "balanced",
    label: "Balanced",
    description: "Even mix of quality, speed, and scope",
  },
  {
    value: "deliberate",
    label: "Deliberate",
    description: "Spend more time on polish and edge cases",
  },
] as const

const STACK_OPTIONS = [
  {
    value: "react",
    label: "React",
    description: "UI composition and component logic",
  },
  {
    value: "tanstack",
    label: "TanStack",
    description: "Router, Query, and form tooling",
  },
  {
    value: "tailwind",
    label: "Tailwind CSS",
    description: "Design tokens and responsive styling",
  },
  {
    value: "zod",
    label: "Zod",
    description: "Runtime validation and schema contracts",
  },
  {
    value: "vitest",
    label: "Vitest",
    description: "Tests for critical form behavior",
  },
  {
    value: "storybook",
    label: "Storybook",
    description: "Isolated UI review and design handoff",
  },
] as const

const PRESET_VALUES: Record<string, ProjectFormValues> = {
  starter: {
    projectName: "Starter Launchpad",
    teamSize: 4,
    budget: 25000,
    description:
      "A polished starter app for fast-moving teams that need reusable UI, forms, and route-level patterns.",
    category: "web",
    template: "clean",
    stack: ["react", "tanstack", "zod"],
    delivery: "balanced",
    priority: "medium",
    featured: true,
    publicListing: true,
    notifyTeam: true,
    coverImage: null,
  },
  internal: {
    projectName: "Internal Ops Console",
    teamSize: 8,
    budget: 48000,
    description:
      "An admin experience for managing records, approvals, and team workflows with strong validation.",
    category: "internal",
    template: "editorial",
    stack: ["react", "tanstack", "tailwind", "vitest"],
    delivery: "deliberate",
    priority: "high",
    featured: false,
    publicListing: false,
    notifyTeam: true,
    coverImage: null,
  },
}

function FormPlaygroundPage() {
  const [submitted, setSubmitted] = useState<ProjectFormValues | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  const [coverInputKey, setCoverInputKey] = useState(0)
  const coverPreviewUrlRef = useRef<string | null>(null)

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      projectName: "",
      teamSize: 3,
      budget: 15000,
      description: "",
      category: "web",
      template: "clean",
      stack: ["react", "tanstack"],
      delivery: "balanced",
      priority: "medium",
      featured: false,
      publicListing: true,
      notifyTeam: true,
      coverImage: null,
    },
    mode: "onChange",
  })

  const watchedValues = (useWatch({ control: form.control }) ??
    form.getValues()) as ProjectFormValues
  const selectedCover = useWatch({ control: form.control, name: "coverImage" })

  useEffect(
    () => () => {
      if (coverPreviewUrlRef.current) {
        URL.revokeObjectURL(coverPreviewUrlRef.current)
      }
    },
    [],
  )

  const updateCoverPreview = (file: File | null) => {
    if (coverPreviewUrlRef.current) {
      URL.revokeObjectURL(coverPreviewUrlRef.current)
      coverPreviewUrlRef.current = null
    }

    if (!file) {
      setCoverPreview(null)
      return
    }

    const previewUrl = URL.createObjectURL(file)
    coverPreviewUrlRef.current = previewUrl
    setCoverPreview(previewUrl)
  }

  const applyPreset = (preset: keyof typeof PRESET_VALUES) => {
    form.reset(PRESET_VALUES[preset])
    setSubmitted(null)
    setCoverInputKey((current) => current + 1)
    updateCoverPreview(null)
  }

  const handleSubmit = (values: ProjectFormValues) => {
    setSubmitted(values)
    toast.success(
      "Form saved",
      `${values.projectName} is ready for the next step.`,
    )
  }

  const stackSelection = watchedValues.stack ?? []

  const updateStack = (value: (typeof stackValues)[number]) => {
    const current = form.getValues("stack")
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]

    form.setValue("stack", next, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    })
  }

  return (
    <TooltipProvider>
      <div className="relative overflow-hidden bg-background">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(244,114,182,0.14),_transparent_26%),linear-gradient(to_bottom,_rgba(255,255,255,0.7),_transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(244,114,182,0.12),_transparent_26%),linear-gradient(to_bottom,_rgba(0,0,0,0.22),_transparent_45%)]" />

        <div className="container mx-auto max-w-7xl px-6 py-10 lg:py-14">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                <SquareAsterisk className="h-3.5 w-3.5 text-primary" />
                Form playground
              </p>
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  A production-style form sample for every field type you’ll actually use.
                </h1>
                <p className="max-w-2xl text-muted-foreground">
                  Text, number, textarea, select, multiselect, radio, checkbox,
                  buttons, tooltips, and file uploads in one place, wired with
                  React Hook Form and Zod.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => applyPreset("starter")}>
                Load starter preset
              </Button>
              <Button variant="outline" onClick={() => applyPreset("internal")}>
                Load internal preset
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  form.reset()
                  setSubmitted(null)
                  setCoverInputKey((current) => current + 1)
                  updateCoverPreview(null)
                }}
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-3xl border bg-background/85 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmit)}
                  className="space-y-8"
                >
                  <section className="space-y-5">
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-semibold">Project basics</h2>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <CircleHelp className="h-4 w-4" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          Set the core metadata that drives the rest of the form.
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="projectName"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>Project name</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Launchpad for new projects"
                                autoComplete="off"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="teamSize"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center gap-2">
                              <FormLabel>Team size</FormLabel>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button
                                    type="button"
                                    className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                                  >
                                    <CircleHelp className="h-4 w-4" />
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  Number of people actively working on the build.
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <FormControl>
                              <Input
                                {...field}
                                type="number"
                                min={1}
                                step={1}
                                onChange={(event) =>
                                  field.onChange(event.target.valueAsNumber)
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center gap-2">
                              <FormLabel>Budget</FormLabel>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button
                                    type="button"
                                    className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                                  >
                                    <CircleHelp className="h-4 w-4" />
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  Use a number input for currency or effort estimation.
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <FormControl>
                              <Input
                                {...field}
                                type="number"
                                min={1000}
                                step={500}
                                onChange={(event) =>
                                  field.onChange(event.target.valueAsNumber)
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Describe the scope, constraints, and what success looks like."
                                className="min-h-[150px]"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <h2 className="text-lg font-semibold">Categorization</h2>

                    <div className="grid gap-5 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category with icons</FormLabel>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {CATEGORY_OPTIONS.map((option) => {
                                  const Icon = option.icon

                                  return (
                                    <SelectItem
                                      key={option.value}
                                      value={option.value}
                                      textValue={option.label}
                                    >
                                      <div className="flex items-center gap-2">
                                        <Icon className="h-4 w-4 text-primary" />
                                        <div className="flex flex-col">
                                          <span className="font-medium">
                                            {option.label}
                                          </span>
                                          <span className="text-xs text-muted-foreground">
                                            {option.description}
                                          </span>
                                        </div>
                                      </div>
                                    </SelectItem>
                                  )
                                })}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="template"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Template with image swatches</FormLabel>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Pick a visual style" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {TEMPLATE_OPTIONS.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                    textValue={option.label}
                                  >
                                    <div className="flex items-center gap-3">
                                      <div
                                        className={`h-10 w-14 rounded-md border border-border/70 ${option.swatchClass}`}
                                      />
                                      <div className="flex flex-col">
                                        <span className="font-medium">
                                          {option.label}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                          {option.description}
                                        </span>
                                      </div>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <h2 className="text-lg font-semibold">Delivery style</h2>

                    <FormField
                      control={form.control}
                      name="delivery"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <FormLabel>Delivery speed</FormLabel>
                          <FormControl>
                            <RadioGroup
                              value={field.value}
                              onValueChange={field.onChange}
                              className="grid gap-3 md:grid-cols-3"
                            >
                              {DELIVERY_OPTIONS.map((option) => (
                                <label
                                  key={option.value}
                                  className="flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors hover:border-primary/50 hover:bg-muted/30"
                                >
                                  <RadioGroupItem
                                    value={option.value}
                                    className="mt-1"
                                  />
                                  <div className="space-y-1">
                                    <p className="font-medium">{option.label}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {option.description}
                                    </p>
                                  </div>
                                </label>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <h2 className="text-lg font-semibold">Priority via buttons</h2>

                    <FormField
                      control={form.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <p className="text-sm font-medium leading-none">
                            Priority
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {priorityValues.map((value) => {
                              const active = field.value === value

                              return (
                                <Button
                                  key={value}
                                  type="button"
                                  variant={active ? "default" : "outline"}
                                  onClick={() => field.onChange(value)}
                                >
                                  {value[0].toUpperCase() + value.slice(1)}
                                </Button>
                              )
                            })}
                          </div>
                          <FormDescription>
                            Buttons work well when the set of choices is small and you want an obvious selected state.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-semibold">Technology stack</h2>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <CircleHelp className="h-4 w-4" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          Multi-select with checkbox pills is often the simplest production pattern.
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <FormField
                      control={form.control}
                      name="stack"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {STACK_OPTIONS.map((option) => {
                                const checked = field.value.includes(option.value)

                                return (
                                  <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => updateStack(option.value)}
                                    className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                                      checked
                                        ? "border-primary bg-primary/5 shadow-sm"
                                        : "hover:border-primary/40 hover:bg-muted/20"
                                    }`}
                                  >
                                    <Checkbox
                                      checked={checked}
                                      onClick={(event) => event.stopPropagation()}
                                      onCheckedChange={() =>
                                        updateStack(option.value)
                                      }
                                      className="mt-0.5"
                                    />
                                    <div className="space-y-1">
                                      <p className="font-medium">{option.label}</p>
                                      <p className="text-sm text-muted-foreground">
                                        {option.description}
                                      </p>
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          </FormControl>
                          <FormDescription>
                            Selected technologies are shown in the live preview and in the submitted payload.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <h2 className="text-lg font-semibold">Flags and attachments</h2>

                    <div className="grid gap-5 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="featured"
                        render={({ field }) => (
                          <FormItem className="rounded-2xl border p-4">
                            <div className="flex items-start gap-3">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={(checked) =>
                                    field.onChange(Boolean(checked))
                                  }
                                  className="mt-1"
                                />
                              </FormControl>
                              <div className="space-y-1">
                                <FormLabel className="text-base">
                                  Featured project
                                </FormLabel>
                                <FormDescription>
                                  Highlight this form entry in internal lists.
                                </FormDescription>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="publicListing"
                        render={({ field }) => (
                          <FormItem className="rounded-2xl border p-4">
                            <div className="flex items-start gap-3">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={(checked) =>
                                    field.onChange(Boolean(checked))
                                  }
                                  className="mt-1"
                                />
                              </FormControl>
                              <div className="space-y-1">
                                <FormLabel className="text-base">
                                  Public listing
                                </FormLabel>
                                <FormDescription>
                                  Show this item to external users or the marketing site.
                                </FormDescription>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="notifyTeam"
                        render={({ field }) => (
                          <FormItem className="rounded-2xl border p-4 md:col-span-2">
                            <div className="flex items-start gap-3">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={(checked) =>
                                    field.onChange(Boolean(checked))
                                  }
                                  className="mt-1"
                                />
                              </FormControl>
                              <div className="space-y-1">
                                <FormLabel className="text-base">
                                  Notify the team
                                </FormLabel>
                                <FormDescription>
                                  Send a handoff message when the form is submitted.
                                </FormDescription>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="coverImage"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2 rounded-2xl border border-dashed p-4">
                            <div className="flex items-center justify-between gap-3">
                              <div className="space-y-1">
                                <FormLabel className="text-base">
                                  File upload
                                </FormLabel>
                                <FormDescription>
                                  Upload an image or design asset for the project.
                                </FormDescription>
                              </div>
                              <div className="rounded-full bg-primary/10 p-2 text-primary">
                                <CloudUpload className="h-5 w-5" />
                              </div>
                            </div>
                            <FormControl>
                              <Input
                                key={coverInputKey}
                                name={field.name}
                                onBlur={field.onBlur}
                                type="file"
                                accept="image/*"
                                onChange={(event) => {
                                  const file = event.target.files?.[0] ?? null
                                  field.onChange(file)
                                  updateCoverPreview(file)
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                            {selectedCover ? (
                              <div className="mt-4 overflow-hidden rounded-xl border bg-muted/30">
                                {coverPreview ? (
                                  <img
                                    src={coverPreview}
                                    alt={selectedCover.name}
                                    className="h-40 w-full object-cover"
                                  />
                                ) : null}
                                <div className="flex items-center gap-2 border-t px-3 py-2 text-sm text-muted-foreground">
                                  <FileImage className="h-4 w-4" />
                                  <span>{selectedCover.name}</span>
                                </div>
                              </div>
                            ) : null}
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>

                  <section className="space-y-5 border-t pt-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <h2 className="text-lg font-semibold">Quick actions</h2>
                        <p className="text-sm text-muted-foreground">
                          Buttons often do more than submit. They can load presets, reset state, or save drafts.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => applyPreset("starter")}
                        >
                          Starter
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => applyPreset("internal")}
                        >
                          Internal
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => form.reset()}
                        >
                          Reset form
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          toast.info(
                            "Draft saved",
                            "This action is where you could persist a draft.",
                          )
                        }
                      >
                        Save draft
                      </Button>
                      <Button type="submit">
                        <Rocket className="mr-2 h-4 w-4" />
                        Submit form
                      </Button>
                    </div>
                  </section>
                </form>
              </Form>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-3xl border bg-background/85 p-5 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Live summary</p>
                    <h3 className="text-xl font-semibold">Current values</h3>
                  </div>
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Layers3 className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <SummaryCard label="Category" value={watchedValues.category} />
                    <SummaryCard label="Template" value={watchedValues.template} />
                    <SummaryCard label="Priority" value={watchedValues.priority} />
                    <SummaryCard
                      label="Stack"
                      value={`${stackSelection.length} selected`}
                    />
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <p className="mb-2 text-sm font-medium">Selected stack</p>
                    <div className="flex flex-wrap gap-2">
                      {stackSelection.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border bg-background px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <p className="text-sm font-medium">Submitted payload</p>
                    </div>
                    <pre className="max-h-[320px] overflow-auto rounded-xl bg-background p-4 text-xs leading-relaxed text-muted-foreground">
                      {JSON.stringify(
                        {
                          ...watchedValues,
                          coverImage: selectedCover?.name ?? null,
                        },
                        null,
                        2,
                      )}
                    </pre>
                  </div>

                  {submitted ? (
                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        Last submission
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {submitted.projectName} was submitted with{" "}
                        {submitted.stack.length} selected stack item
                        {submitted.stack.length === 1 ? "" : "s"}.
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-muted/20 p-3">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-medium capitalize">{value}</p>
    </div>
  )
}
