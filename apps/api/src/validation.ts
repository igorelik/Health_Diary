import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from "express";
import { z } from "zod";

type ValidatedHandler<T> = (
  input: T,
  request: Request,
  response: Response,
  next: NextFunction,
) => void | Promise<void>;

function createValidatedHandler<T extends z.ZodType>(
  schema: T,
  readInput: (request: Request) => unknown,
  handler: ValidatedHandler<z.output<T>>,
): RequestHandler {
  return (request, response, next) => {
    const result = schema.safeParse(readInput(request));
    if (!result.success) {
      response.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Request validation failed",
          details: result.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        },
      });
      return;
    }

    try {
      return handler(result.data, request, response, next);
    } catch (error) {
      next(error);
    }
  };
}

export function createValidatedBodyHandler<T extends z.ZodType>(
  schema: T,
  handler: ValidatedHandler<z.output<T>>,
): RequestHandler {
  return createValidatedHandler(schema, (request) => request.body, handler);
}

export function createValidatedQueryHandler<T extends z.ZodType>(
  schema: T,
  handler: ValidatedHandler<z.output<T>>,
): RequestHandler {
  return createValidatedHandler(schema, (request) => request.query, handler);
}

export const errorHandler: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next,
) => {
  void _next;

  if (
    error instanceof SyntaxError &&
    "type" in error &&
    error.type === "entity.parse.failed"
  ) {
    response.status(400).json({
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON",
      },
    });
    return;
  }

  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Internal server error",
    },
  });
};
