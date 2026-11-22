import { Router } from "express";
import { validateBody } from "../../middleware/validate";
import { getTeachersHandler, createTeacherHandler } from "./teacher.controller";
import { createTeacherSchema } from "./teacher.schema";

export const teachersRouter = Router();

teachersRouter.get("/", getTeachersHandler);
teachersRouter.post(
  "/",
  validateBody(createTeacherSchema),
  createTeacherHandler,
);
