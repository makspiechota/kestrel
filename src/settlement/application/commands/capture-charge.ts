// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { CaptureCharge, CaptureChargeOutcome } from './capture-charge.gen.ts';
import type { SettlementDependencies } from '../../settlement.dependencies.gen.ts';

/**
 * Capture Charge
 */
export async function handleCaptureCharge(
  _command: CaptureCharge,
  _dependencies: SettlementDependencies,
): Promise<CaptureChargeOutcome> {
  throw new Error('Capture Charge is not implemented yet.');
}
