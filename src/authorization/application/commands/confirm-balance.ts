// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { ConfirmBalance, ConfirmBalanceDecision, ConfirmBalanceGiven } from './confirm-balance.gen.ts';

/** Confirm Balance: the decision only. Loading, invariants, saving and publishing are generated beside it. */
export function decideConfirmBalance(command: ConfirmBalance, given: ConfirmBalanceGiven): ConfirmBalanceDecision {
  const account = given.spendingAccount;
  if (account && command.sequenceNumber <= account.sequenceNumber) {
    return {
      outcome: { kind: 'confirmed', companyId: command.companyId, confirmedBalance: account.confirmedBalance, sequenceNumber: account.sequenceNumber },
    };
  }
  const opened = account ?? { reserved: 0, teams: {}, users: {}, holds: {}, decisions: {} };
  return {
    outcome: { kind: 'confirmed', companyId: command.companyId, confirmedBalance: command.balance, sequenceNumber: command.sequenceNumber },
    state: { ...opened, confirmedBalance: command.balance, sequenceNumber: command.sequenceNumber },
    events: [{ type: 'SettlementBalanceConfirmed' }],
  };
}
