import express from "express";
import { notFound } from "./middleware/not-found";

export const app = express();
app.use(notFound);
