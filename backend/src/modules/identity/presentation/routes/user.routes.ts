import { RequestHandler, Router } from 'express';

import { asyncHandler } from '../../../../shared/express/async-handler.js';
import { requireAuth } from '../../../../shared/middlewares/require-auth.middleware.js';
import { validateBody } from '../../../../shared/middlewares/validate-body.middleware.js';
import { UserController } from '../controllers/user.controller.js';
import { deleteAccountSchema } from '../schemas/delete-account.schema.js';

export function createUserRoutes(
  controller: UserController,
  authenticate: RequestHandler,
  deleteAccountLimiter: RequestHandler,
): Router {
  const router = Router();
  router.delete(
    '/api/v1/users/me',
    authenticate,
    requireAuth(),
    deleteAccountLimiter,
    validateBody(deleteAccountSchema),
    asyncHandler(controller.deleteAccountHandler),
  );
  return router;
}
