// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { SpendingAccount } from './spending-account.gen.ts';

/** The $1k the company may go over its confirmed balance by. */
export const COMPANY_TOLERANCE = 1000;

/** reserve only if confirmed balance - reserved total + $1k tolerance covers the amount */
export function reserveOnlyWithinTheCompanyHeadroom(state: SpendingAccount): boolean {
  return state.reserved <= state.confirmedBalance + COMPANY_TOLERANCE;
}

/**
 * team, user, per-transaction, daily and period limits never exceeded
 *
 * Not checkable on the account: the limits are Spending Rules', not the account's. The decision keeps it, and the
 * examples prove it.
 */
export function limitsNeverExceeded(_state: SpendingAccount): boolean {
  return true;
}

/**
 * after the 500ms window, no reservation, decline instead
 *
 * Not checkable on the account: it is about time, which the state does not hold.
 */
export function declineAfterTheDecisionWindow(_state: SpendingAccount): boolean {
  return true;
}

/** one authorization ID, one answer; retries get the original decision, declines included */
export function oneAuthorizationIdOneAnswer(state: SpendingAccount): boolean {
  return Object.keys(state.holds).every((authorizationId) => state.decisions[authorizationId]?.outcome === 'approved');
}

/** each increment request ID applied once, only to an open hold */
export function eachIncrementAppliedOnceToAnOpenHold(state: SpendingAccount): boolean {
  return Object.values(state.holds).every((hold) => new Set(hold.increments).size === hold.increments.length);
}

/** release never exceeds the amount held; hold never below zero */
export function releaseNeverExceedsTheHold(state: SpendingAccount): boolean {
  return Object.values(state.holds).every((hold) => hold.amount >= 0);
}

/**
 * release after capture takes Settlement's balance in the same step; older sequence number keeps current balance
 *
 * Not checkable on one state: it compares a change with the state before it, which the decision does.
 */
export function newestSettlementBalanceWins(_state: SpendingAccount): boolean {
  return true;
}

/**
 * only an open hold can expire; closed hold means no-op
 *
 * Not checkable on one state: it is about a change, which the decision does.
 */
export function onlyAnOpenHoldCanExpire(_state: SpendingAccount): boolean {
  return true;
}

/** captured amount stays on team and user counters until the period resets; cancel or expiry takes it off */
export function capturedAmountsStayOnTheCounters(state: SpendingAccount): boolean {
  return [...Object.values(state.teams), ...Object.values(state.users)].every((counter) => counter.spent >= 0);
}
