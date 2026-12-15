// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import type { SpendingRulesReadModel } from '../read-models.gen.ts';
import type { SpendingRulesProjectedEvent } from './spending-rules.gen.ts';

/** Spending Rules: how each event changes the view it names. Subscribing, loading and saving are generated beside it. */
export function projectSpendingRules(view: SpendingRulesReadModel | null, event: SpendingRulesProjectedEvent): SpendingRulesReadModel {
  const rules = view ?? { teams: {}, users: {} };
  return event.scope === 'team'
    ? { ...rules, teams: { ...rules.teams, [event.subjectId]: { limit: event.limit } } }
    : { ...rules, users: { ...rules.users, [event.subjectId]: { limit: event.limit } } };
}
