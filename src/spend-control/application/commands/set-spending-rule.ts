// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { SetSpendingRule, SetSpendingRuleDecision, SetSpendingRuleGiven } from './set-spending-rule.gen.ts';

/** Set Spending Rule: the decision only. Loading, invariants, saving and publishing are generated beside it. */
export function decideSetSpendingRule(command: SetSpendingRule, given: SetSpendingRuleGiven): SetSpendingRuleDecision {
  if (given.spendingRule) return { outcome: { kind: 'rule-exists' } };
  const { ruleId, ...rule } = command;
  return {
    outcome: { kind: 'set', ruleId },
    state: rule,
    events: [{ type: 'SpendingRuleCreated', ruleId, ...rule }],
  };
}
