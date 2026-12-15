// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import { COMPANY_TOLERANCE } from '../../domain/spending-account.ts';
import type { RequestNewAuthorization, RequestNewAuthorizationDecision, RequestNewAuthorizationGiven } from './request-new-authorization.gen.ts';

type DeclineReason = Extract<RequestNewAuthorizationDecision['outcome'], { kind: 'declined' }>['reason'];

/** Request New Authorization: the decision only. Loading, invariants, saving and publishing are generated beside it. */
export function decideRequestNewAuthorization(
  command: RequestNewAuthorization,
  given: RequestNewAuthorizationGiven,
): RequestNewAuthorizationDecision {
  const account = given.spendingAccount;
  if (!account) return { outcome: { kind: 'declined', reason: 'company-headroom' }, events: [{ type: 'AuthorizationDeclined' }] };

  const earlier = account.decisions[command.authorizationId];
  if (earlier) {
    return earlier.outcome === 'approved'
      ? { outcome: { kind: 'approved', authorizationId: command.authorizationId } }
      : { outcome: { kind: 'declined', reason: earlier.reason as DeclineReason } };
  }

  const decline = (reason: DeclineReason): RequestNewAuthorizationDecision => ({
    outcome: { kind: 'declined', reason },
    state: { ...account, decisions: { ...account.decisions, [command.authorizationId]: { outcome: 'declined', reason } } },
    events: [{ type: 'AuthorizationDeclined' }],
  });

  if (given.cardDisabled?.cards.includes(command.cardId)) return decline('card-disabled');
  const blacklist = given.merchantBlacklistedMccBlacklisted;
  if (blacklist && (blacklist.merchants.includes(command.merchantId) || blacklist.mccs.includes(command.mcc))) {
    return decline('merchant-blacklisted');
  }

  const companyHeadroom = account.confirmedBalance - account.reserved + COMPANY_TOLERANCE;
  if (command.amount > companyHeadroom) return decline('company-headroom');
  const teamSpent = account.teams[command.teamId]?.spent ?? 0;
  const teamLimit = given.spendingRules?.teams[command.teamId]?.limit ?? 0;
  if (command.amount > teamLimit - teamSpent) return decline('team-headroom');
  const userSpent = account.users[command.userId]?.spent ?? 0;
  const userLimit = given.spendingRules?.users[command.userId]?.limit ?? 0;
  if (command.amount > userLimit - userSpent) return decline('user-headroom');

  return {
    outcome: { kind: 'approved', authorizationId: command.authorizationId },
    state: {
      ...account,
      reserved: account.reserved + command.amount,
      teams: { ...account.teams, [command.teamId]: { spent: teamSpent + command.amount } },
      users: { ...account.users, [command.userId]: { spent: userSpent + command.amount } },
      holds: {
        ...account.holds,
        [command.authorizationId]: { teamId: command.teamId, userId: command.userId, amount: command.amount, open: true, increments: [] },
      },
      decisions: { ...account.decisions, [command.authorizationId]: { outcome: 'approved' } },
    },
    events: [{ type: 'HoldPlaced' }, { type: 'NewAuthorizationApproved' }],
  };
}
