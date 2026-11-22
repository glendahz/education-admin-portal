import type { Request, Response } from "express";
import type { CreateTeacherInput } from "./teacher.schema";
import {
  createTeacher,
  getAllTeachers as getTeachers,
} from "./teacher.service";

export async function getTeachersHandler(
  _req: Request,
  res: Response,
): Promise<void> {
  const teachers = await getTeachers();
  res.status(200).json({ data: teachers });
}

export async function createTeacherHandler(
  req: Request,
  res: Response,
): Promise<void> {
  const teacher = await createTeacher(req.body as CreateTeacherInput);
  res.status(201).json({ data: teacher });
}
