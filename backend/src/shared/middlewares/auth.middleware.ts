import { Request, Response, NextFunction } from 'express';

import { ITokenProvider } from '../../modules/identity/domain/ports/token-provider.port.js';
import { AuthenticationError } from '../errors/app-error.js';
import { ErrorCode } from '../errors/error-codes.js';

export const authMiddleware =
  (tokenProvider: ITokenProvider, isActiveAccount: (id: string) => Promise<boolean>) =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      next();
      return;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      next();
      return;
    }

    try {
      const payload = tokenProvider.verifyAccessToken(token);
      if (!(await isActiveAccount(payload.sub))) {
        return next(new AuthenticationError(ErrorCode.UNAUTHORIZED, 'Account is no longer active'));
      }
      req.user = payload;
      next();
    } catch (error) {
      next(error);
    }
  };
