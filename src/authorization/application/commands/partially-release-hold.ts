// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { PartiallyReleaseHold, PartiallyReleaseHoldOutcome } from './partially-release-hold.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Partially Release Hold
 */
export async function handlePartiallyReleaseHold(
  _command: PartiallyReleaseHold,
  _dependencies: AuthorizationDependencies,
): Promise<PartiallyReleaseHoldOutcome> {
  throw new Error('Partially Release Hold is not implemented yet.');
}
