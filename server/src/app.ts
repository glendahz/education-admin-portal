import express from "express";
import { errorHandler } from "./middleware/error-handler";
import { notFound } from "./middleware/not-found";
import { teachersRouter } from "./modules/teachers/teacher.router";

export const app = express();

app.use(express.json());
app.use("/api/teachers", teachersRouter);
app.use(notFound);
app.use(errorHandler);
