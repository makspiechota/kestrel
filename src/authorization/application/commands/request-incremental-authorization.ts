// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { RequestIncrementalAuthorization, RequestIncrementalAuthorizationOutcome } from './request-incremental-authorization.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Request Incremental Authorization
 */
export async function handleRequestIncrementalAuthorization(
  _command: RequestIncrementalAuthorization,
  _dependencies: AuthorizationDependencies,
): Promise<RequestIncrementalAuthorizationOutcome> {
  throw new Error('Request Incremental Authorization is not implemented yet.');
}
