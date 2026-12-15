// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { PlaceHold, PlaceHoldOutcome } from './place-hold.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Place Hold
 */
export async function handlePlaceHold(
  _command: PlaceHold,
  _dependencies: AuthorizationDependencies,
): Promise<PlaceHoldOutcome> {
  throw new Error('Place Hold is not implemented yet.');
}
