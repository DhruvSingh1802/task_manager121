// import type {
//   Request,
//   Response,
//   NextFunction,
//   ErrorRequestHandler,
//   RequestHandler,
// } from 'express';
// import { ZodError } from 'zod';

// /**
//  * Global error handling middleware
//  */
// export const errorHandler: ErrorRequestHandler = (
//   err,
//   req,
//   res,
//   next
// ) => {
//   console.error('Error:', err);

//   // Zod validation errors
//   if (err instanceof ZodError) {
//     res.status(400).json({
//       error: 'Validation error',
//       details: err.errors.map((e) => ({
//         field: e.path.join('.'),
//         message: e.message,
//       })),
//     });
//     return;
//   }

//   // MongoDB duplicate key error
//   if ((err as any).code === 11000) {
//     res.status(409).json({
//       error: 'Duplicate entry',
//       message: 'A record with this information already exists',
//     });
//     return;
//   }

//   // MongoDB cast error (invalid ID)
//   if ((err as any).name === 'CastError') {
//     res.status(400).json({
//       error: 'Invalid ID format',
//     });
//     return;
//   }

//   const statusCode = (err as any).statusCode || 500;
//   const message = (err as any).message || 'Internal server error';

//   res.status(statusCode).json({
//     error: message,
//   });
// };

// /**
//  * 404 Not Found handler
//  */
// export const notFoundHandler: RequestHandler = (req, res) => {
//   res.status(404).json({
//     error: 'Route not found',
//     path: req.path,
//   });
// };
// export {};
import type { RequestHandler } from 'express';
import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from 'express';
import { ZodError } from 'zod';

export const errorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  // Log safely
  console.error('Error message:', err?.message);
  if (process.env.NODE_ENV !== 'production') {
    console.error('Error stack:', err?.stack);
  }

  // Zod validation errors
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation error',
      details: err.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
    return;
  }

  // MongoDB duplicate key error
  if ((err as any).code === 11000) {
    res.status(409).json({
      error: 'Duplicate entry',
      message: 'A record with this information already exists',
    });
    return;
  }

  // MongoDB cast error (invalid ID)
  if ((err as any).name === 'CastError') {
    res.status(400).json({
      error: 'Invalid ID format',
    });
    return;
  }

  const statusCode = (err as any).statusCode || 500;
  const message = (err as any).message || 'Internal server error';

  res.status(statusCode).json({
    error: message,
  });
};

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
  });
};