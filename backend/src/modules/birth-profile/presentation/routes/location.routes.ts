import { Request, RequestHandler, Router } from 'express';

import { asyncHandler } from '../../../../shared/express/async-handler.js';
import { validateQuery } from '../../../../shared/middlewares/validate-query.middleware.js';
import { LocationSearchController } from '../controllers/location-search.controller.js';
import {
  SearchLocationsQuery,
  searchLocationsQuerySchema,
} from '../schemas/location-search.schema.js';

export interface LocationRateLimiters {
  search?: RequestHandler;
}

const noopMiddleware: RequestHandler = (_req, _res, next) => next();

export function createLocationRoutes(
  controller: LocationSearchController,
  rateLimiters?: LocationRateLimiters,
): Router {
  const router = Router();

  router.get(
    '/search',
    rateLimiters?.search ?? noopMiddleware,
    validateQuery(searchLocationsQuerySchema),
    asyncHandler((req, res) =>
      controller.search(
        req as unknown as Request<unknown, unknown, unknown, SearchLocationsQuery>,
        res,
      ),
    ),
  );

  const apiRouter = Router();
  apiRouter.use('/api/v1/locations', router);

  return apiRouter;
}
