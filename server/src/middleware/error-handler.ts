import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError } from "../lib/api-error";

interface BodyParserError {
  type?: string;
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof ApiError) {
    res.status(error.status).json({ error: error.message });
    return;
  }

  if (error instanceof ZodError) {
    const issue = error.issues[0];
    if (!issue) {
      res.status(400).json({ error: "Invalid request body" });
      return;
    }

    let message;
    const location = issue.path.map(String).join(".");
    if (location) {
      message = `${location}: ${issue.message}`;
    } else {
      message = issue.message;
    }
    res.status(400).json({ error: message });
    return;
  }

  if (typeof error === "object" && error !== null) {
    const bodyParserError = error as BodyParserError;
    if (bodyParserError.type === "entity.parse.failed") {
      res.status(400).json({ error: "Invalid JSON request body" });
      return;
    }
    if (bodyParserError.type === "entity.too.large") {
      res.status(413).json({ error: "Request body is too large" });
      return;
    }
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
}
