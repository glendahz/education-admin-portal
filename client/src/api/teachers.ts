import { apiRequest } from "./client";
import type { CreateTeacherInput, TeacherRecord } from "../types/teacher";

export async function getTeachers(): Promise<TeacherRecord[]> {
  const body = await apiRequest<{ data: TeacherRecord[] }>("/api/teachers");
  return body.data;
}

export async function createTeacher(
  input: CreateTeacherInput,
): Promise<TeacherRecord> {
  const body = await apiRequest<{ data: TeacherRecord }>("/api/teachers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return body.data;
}
