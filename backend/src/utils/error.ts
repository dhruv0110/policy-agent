import { Request, Response, NextFunction } from 'express';

export interface IError extends Error {
  statusCode?: number;
}

export const createError = (statusCode: number, message: string): IError => {
  const error = new Error(message) as IError;
  error.statusCode = statusCode;
  return error;
};

export const errorHandler = (err: IError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    statusCode,
    message
  });
};