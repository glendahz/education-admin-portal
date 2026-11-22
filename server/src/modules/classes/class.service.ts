import { Prisma } from "../../generated/prisma/client";
import { ApiError } from "../../lib/api-error";
import { prisma } from "../../lib/prisma";
import {
  isForeignKeyConstraintError,
  isUniqueConstraintError,
} from "../../lib/prisma-errors";
import type { ClassCreateInput } from "./class.schema";

const classSelect = {
  level: true,
  name: true,
  formTeacher: {
    select: { name: true },
  },
} as const;

export type ClassResponse = Prisma.ClassGetPayload<{
  select: typeof classSelect;
}>;

export async function getClasses(): Promise<ClassResponse[]> {
  return await prisma.class.findMany({ select: classSelect });
}

export async function createClass(
  input: ClassCreateInput,
): Promise<ClassResponse> {
  try {
    const { teacherEmail, ...data } = input;
    return await prisma.class.create({
      data: { ...data, formTeacherEmail: teacherEmail },
      select: classSelect,
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      // identify conflict field
      const [nameConflict, teacherConflict] = await Promise.all([
        prisma.class.findUnique({
          where: { name: input.name },
          select: { name: true },
        }),
        prisma.class.findUnique({
          where: { formTeacherEmail: input.teacherEmail },
          select: {
            name: true,
            formTeacher: {
              select: { name: true },
            },
          },
        }),
      ]);

      if (nameConflict) {
        throw new ApiError(400, `Class '${nameConflict.name}' already exists.`);
      }

      if (teacherConflict) {
        throw new ApiError(
          400,
          `Teacher '${teacherConflict.formTeacher.name}' already has a form class.`,
        );
      }

      throw new ApiError(
        400,
        "The class could not be created because it conflicts with an existing class.",
      );
    }

    if (isForeignKeyConstraintError(error)) {
      throw new ApiError(
        400,
        `No teacher with email '${input.teacherEmail}' exists.`,
      );
    }

    throw error;
  }
}
