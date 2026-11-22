import type { Request, Response } from "express";
import { getClasses, createClass } from "./class.service";
import type { ClassCreateInput as CreateClassInput } from "./class.schema";

export async function getClassesHandler(
  _req: Request,
  res: Response,
): Promise<void> {
  const classes = await getClasses();
  res.status(200).json({ data: classes });
}

export async function createClassHandler(
  req: Request,
  res: Response,
): Promise<void> {
  const class_ = await createClass(req.body as CreateClassInput);
  res.status(201).json({ data: class_ });
}
