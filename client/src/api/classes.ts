import { apiRequest } from "./client";
import type { ClassRecord, CreateClassInput } from "../types/class";

export async function getClasses(): Promise<ClassRecord[]> {
  const body = await apiRequest<{ data: ClassRecord[] }>("/api/classes");
  return body.data;
}

export async function createClass(
  input: CreateClassInput,
): Promise<ClassRecord> {
  const body = await apiRequest<{ data: ClassRecord }>("/api/classes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return body.data;
}
