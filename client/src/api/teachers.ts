import { apiRequest } from "./client";
import type { TeacherRecord } from "../types/teacher";

export async function getTeachers(): Promise<TeacherRecord[]> {
  const body = await apiRequest<{ data: TeacherRecord[] }>("/api/teachers");
  return body.data;
}
