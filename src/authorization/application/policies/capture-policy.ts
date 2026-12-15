// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { AuthorizationDependencies } from '../../authorization.dependencies.gen.ts';

/**
 * Capture Policy
 *
 * whenever Charge Captured, Release Hold with Settlement's new balance + sequence number
 */
export function subscribeCapturePolicy(_dependencies: AuthorizationDependencies): void {}
