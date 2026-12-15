// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { CapturePartialCharge, CapturePartialChargeOutcome } from './capture-partial-charge.gen.ts';
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Capture Partial Charge
 */
export async function handleCapturePartialCharge(
  _command: CapturePartialCharge,
  _dependencies: AuthorizationDependencies,
): Promise<CapturePartialChargeOutcome> {
  throw new Error('Capture Partial Charge is not implemented yet.');
}
