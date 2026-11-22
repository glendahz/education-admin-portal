import { Prisma } from "../../generated/prisma/client";
import { ApiError } from "../../lib/api-error";
import { prisma } from "../../lib/prisma";
import { isUniqueConstraintError } from "../../lib/prisma-errors";
import type { CreateTeacherInput } from "./teacher.schema";

const teacherSelect = {
  name: true,
  subject: true,
  email: true,
  contactNumber: true,
} as const;

export type TeacherResponse = Prisma.TeacherGetPayload<{
  select: typeof teacherSelect;
}>;

export async function getAllTeachers(): Promise<TeacherResponse[]> {
  return prisma.teacher.findMany({ select: teacherSelect });
}

export async function createTeacher(
  input: CreateTeacherInput,
): Promise<TeacherResponse> {
  try {
    return await prisma.teacher.create({
      data: input,
      select: teacherSelect,
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      throw new ApiError(
        400,
        `A teacher with email '${input.email}' already exists.`,
      );
    }
    throw error;
  }
}
