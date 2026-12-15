// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { IncreaseHoldAmount, IncreaseHoldAmountOutcome } from './increase-hold-amount.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Increase Hold Amount
 */
export async function handleIncreaseHoldAmount(
  _command: IncreaseHoldAmount,
  _dependencies: AuthorizationDependencies,
): Promise<IncreaseHoldAmountOutcome> {
  throw new Error('Increase Hold Amount is not implemented yet.');
}
