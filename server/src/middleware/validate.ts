import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";
import { ApiError } from "../lib/api-error";

export function validateBody<T>(schema: ZodType<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const issue = result.error.issues[0];
      if (!issue) {
        next(new ApiError(400, "Invalid request body"));
        return;
      }

      const location = issue.path.map(String).join(".");
      next(
        new ApiError(
          400,
          location ? `${location}: ${issue.message}` : issue.message,
        ),
      );
      return;
    }

    req.body = result.data;
    next();
  };
}
