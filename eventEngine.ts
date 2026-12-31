import { LIFE_EVENTS } from '../data/events';
import { Character, EventChoice, LifeEvent } from '../types/game';
import { applyStatDelta, chance, clamp, summarizeDelta } from './utils';

function matchesCondition(c: Character, e: LifeEvent): boolean {
  if (c.age < e.minAge || c.age > e.maxAge) return false;
  const cond = e.triggerCondition;
  if (!cond) return true;
  if (cond.hasJob && !c.career) return false;
  if (cond.inSchool && !c.education) return false;
  if (cond.hasPartner && !c.npcs.some((n) => n.alive && (n.relationshipType === 'Pacar' || n.relationshipType === 'Pasangan'))) {
    return false;
  }
  if (cond.hasChildren && !c.npcs.some((n) => n.alive && n.relationshipType === 'Anak')) return false;
  if (cond.minCash && c.cash + c.bankBalance < cond.minCash) return false;
  if (cond.minFame && c.fame.popularity < cond.minFame) return false;
  if (cond.inPolitics && c.politics.rank === 'Tidak Aktif') return false;
  if (cond.hasBusiness && c.businesses.length === 0) return false;
  if (cond.inPrison && !c.inPrison) return false;
  return true;
}

export function pickNextEvent(
  c: Character,
  recentEventIds: { id: string; age: number }[]
): LifeEvent | null {
  const candidates = LIFE_EVENTS.filter((e) => {
    if (!matchesCondition(c, e)) return false;
    const lastSeen = recentEventIds.find((r) => r.id === e.id);
    if (lastSeen && c.age - lastSeen.age < (e.cooldownYears ?? 8)) return false;
    return true;
  });

  if (candidates.length === 0) return null;

  const totalWeight = candidates.reduce((sum, e) => sum + e.probability, 0);
  let r = Math.random() * totalWeight;
  for (const e of candidates) {
    r -= e.probability;
    if (r <= 0) return e;
  }
  return candidates[0];
}

export function applyEventChoice(
  c: Character,
  choice: EventChoice
): { text: string; deltaSummary: string; succeeded: boolean } {
  const succeeded =
    choice.successChance === undefined ? true : chance(choice.successChance);
  const effect = succeeded ? choice.successEffect : choice.failureEffect ?? choice.successEffect;

  if (effect.stats) {
    c.stats = applyStatDelta(c.stats, effect.stats);
  }
  let cashDelta = 0;
  if (effect.cash) {
    c.cash += effect.cash;
    cashDelta += effect.cash;
    if (c.cash < 0) {
      c.bankBalance += c.cash;
      c.cash = 0;
    }
  }
  if (effect.bank) {
    c.bankBalance += effect.bank;
    cashDelta += effect.bank;
  }
  if (effect.fame) {
    c.fame.popularity = clamp(c.fame.popularity + effect.fame);
  }
  if (effect.followers) {
    c.fame.followers = Math.max(0, c.fame.followers + effect.followers);
  }
  if (effect.diseaseAdd && !c.diseases.includes(effect.diseaseAdd)) {
    c.diseases.push(effect.diseaseAdd);
  }
  if (effect.diseaseCure && c.diseases.length > 0) {
    c.diseases.shift();
  }
  c.counters.eventsResolved += 1;

  return {
    text: effect.resultText,
    deltaSummary: summarizeDelta(effect.stats, cashDelta),
    succeeded,
  };
}
