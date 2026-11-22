import { z } from "zod";

export const createTeacherSchema = z.object({
  name: z.string().trim().min(1, "name is required"),
  subject: z.string().trim().min(1, "subject is required"),
  email: z
    .string()
    .trim()
    .min(1, "email is required")
    .toLowerCase()
    .pipe(z.email()),
  contactNumber: z
    .string()
    .trim()
    .min(1, "contactNumber is required")
    .regex(/^\d{8}$/),
});

export type CreateTeacherInput = z.infer<typeof createTeacherSchema>;
