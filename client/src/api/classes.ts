import { apiRequest } from "./client";
import type { ClassRecord } from "../types/class";

export async function getClasses(): Promise<ClassRecord[]> {
  const body = await apiRequest<{ data: ClassRecord[] }>("/api/classes");
  return body.data;
}
