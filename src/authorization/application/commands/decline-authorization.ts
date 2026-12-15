// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { DeclineAuthorization, DeclineAuthorizationOutcome } from './decline-authorization.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Decline Authorization
 */
export async function handleDeclineAuthorization(
  _command: DeclineAuthorization,
  _dependencies: AuthorizationDependencies,
): Promise<DeclineAuthorizationOutcome> {
  throw new Error('Decline Authorization is not implemented yet.');
}
