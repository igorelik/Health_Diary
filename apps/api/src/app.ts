import express, { type RequestHandler } from "express";

import { errorHandler } from "./validation.js";

export const app = express();

app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

const notFound: RequestHandler = (_request, response) => {
  response.status(404).json({
    error: { code: "NOT_FOUND", message: "Route not found" },
  });
};

app.use(notFound);
app.use(errorHandler);
