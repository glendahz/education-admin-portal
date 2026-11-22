import z from "zod";

export const createClassSchema = z.object({
  level: z.string().trim().min(1, "level is required"),
  name: z.string().trim().min(1, "name is required"),
  teacherEmail: z
    .string()
    .trim()
    .min(1, "teacherEmail is required")
    .toLowerCase(),
});

export type ClassCreateInput = z.infer<typeof createClassSchema>;
