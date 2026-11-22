import { Router } from "express";
import { createClassHandler, getClassesHandler } from "./class.controller";
import { validateBody } from "../../middleware/validate";
import { createClassSchema } from "./class.schema";

export const classesRouter = Router();

classesRouter.get("/", getClassesHandler);
classesRouter.post("/", validateBody(createClassSchema), createClassHandler);
