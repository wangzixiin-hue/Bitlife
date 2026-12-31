const SEP = '|';

/**
 * Diadaptasi dari pola actionCooldowns.ts (Criskroon/life-simulator).
 * Ledger cooldown per-tahun agar interaksi sosial tertentu (misal 'obrol_santai')
 * tidak di-spam tanpa batas dalam satu tahun yang sama.
 */
export function interactionCooldownKey(npcId: string, interactionId: string): string {
  return `${npcId}${SEP}${interactionId}`;
}

export function isInteractionOnCooldown(
  usedThisYear: string[] | undefined,
  npcId: string,
  interactionId: string
): boolean {
  if (!usedThisYear || usedThisYear.length === 0) return false;
  return usedThisYear.includes(interactionCooldownKey(npcId, interactionId));
}

export function recordInteractionUsed(
  usedThisYear: string[] | undefined,
  npcId: string,
  interactionId: string
): string[] {
  const key = interactionCooldownKey(npcId, interactionId);
  const base = usedThisYear ?? [];
  if (base.includes(key)) return base;
  return [...base, key];
}
