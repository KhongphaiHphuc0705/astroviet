import { Request, Response } from 'express';

import { AppConfig } from '../../../../config/env.config.js';
import { getCurrentUser } from '../../../../shared/context/current-user.js';
import { clearRefreshCookie } from '../../../../shared/cookies/refresh-cookie.util.js';
import { DeleteAccountUseCase } from '../../application/use-cases/delete-account.usecase.js';
import { DeleteAccountRequest } from '../schemas/delete-account.schema.js';

export class UserController {
  constructor(
    private readonly deleteAccountUseCase: DeleteAccountUseCase,
    private readonly config: AppConfig,
  ) {}

  deleteAccountHandler = async (req: Request, res: Response): Promise<void> => {
    const { password } = req.body as DeleteAccountRequest;
    await this.deleteAccountUseCase.execute(getCurrentUser(req).sub, password);
    clearRefreshCookie(res, this.config);
    res.status(204).send();
  };
}
