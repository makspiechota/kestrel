// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { ExpireHold, ExpireHoldOutcome } from './expire-hold.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Expire Hold
 */
export async function handleExpireHold(
  _command: ExpireHold,
  _dependencies: AuthorizationDependencies,
): Promise<ExpireHoldOutcome> {
  throw new Error('Expire Hold is not implemented yet.');
}
