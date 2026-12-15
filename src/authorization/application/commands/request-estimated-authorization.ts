// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { RequestEstimatedAuthorization, RequestEstimatedAuthorizationDecision, RequestEstimatedAuthorizationGiven } from './request-estimated-authorization.gen.ts';

/**
 * Request Estimated Authorization: the decision only. Loading, invariants, saving and publishing are generated beside it.
 */
export function decideRequestEstimatedAuthorization(
  _command: RequestEstimatedAuthorization,
  _given: RequestEstimatedAuthorizationGiven,
): RequestEstimatedAuthorizationDecision {
  throw new Error('Request Estimated Authorization is not implemented yet.');
}
