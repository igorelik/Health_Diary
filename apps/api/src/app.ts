import express, {
  type ErrorRequestHandler,
  type RequestHandler,
} from "express";

export const app = express();

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

const notFound: RequestHandler = (_request, response) => {
  response.status(404).json({ error: "Not Found" });
};

const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
  void _next;
  console.error("Unhandled API error", error);
  response.status(500).json({ error: "Internal Server Error" });
};

app.use(notFound);
app.use(handleError);
