import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

import { BadRequestError } from '../errors/app-error.js';
import { ErrorCode } from '../errors/error-codes.js';

export const validateParams = (schema: z.ZodType) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const errorDetails = z.flattenError(result.error);
      return next(
        new BadRequestError(ErrorCode.MALFORMED_REQUEST, 'Invalid request params', errorDetails),
      );
    }

    req.params = result.data as Request['params'];
    next();
  };
};
