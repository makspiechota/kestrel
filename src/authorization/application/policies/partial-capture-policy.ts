// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Partial Capture Policy
 *
 * whenever Partial Charge Captured, Partially Release Hold with captured amount + Settlement's new balance + sequence number
 */
export function subscribePartialCapturePolicy(_dependencies: AuthorizationDependencies): void {}
