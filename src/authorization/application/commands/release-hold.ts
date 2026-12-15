// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { ReleaseHold, ReleaseHoldOutcome } from './release-hold.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Release Hold
 */
export async function handleReleaseHold(
  _command: ReleaseHold,
  _dependencies: AuthorizationDependencies,
): Promise<ReleaseHoldOutcome> {
  throw new Error('Release Hold is not implemented yet.');
}
