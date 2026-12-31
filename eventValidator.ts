import { LifeEvent } from '../types/game';

export interface EventValidationIssue {
  eventId: string;
  message: string;
}

/**
 * Diadaptasi dari eventValidator.ts (Criskroon/life-simulator).
 * Memeriksa integritas data seluruh kejadian kehidupan saat pengujian.
 */
export function validateAllEvents(events: LifeEvent[]): EventValidationIssue[] {
  const issues: EventValidationIssue[] = [];
  const seenIds = new Set<string>();

  for (const ev of events) {
    if (!ev.id || ev.id.trim().length === 0) {
      issues.push({ eventId: '(empty)', message: 'ID event kosong.' });
    } else if (seenIds.has(ev.id)) {
      issues.push({ eventId: ev.id, message: 'ID event duplikat.' });
    }
    seenIds.add(ev.id);

    if (!ev.title.trim() || !ev.description.trim()) {
      issues.push({ eventId: ev.id, message: 'Judul atau deskripsi kosong.' });
    }
    if (ev.minAge < 0 || ev.maxAge < ev.minAge) {
      issues.push({ eventId: ev.id, message: `Rentang usia tidak valid (${ev.minAge}-${ev.maxAge}).` });
    }
    if (!Number.isFinite(ev.probability) || ev.probability <= 0) {
      issues.push({ eventId: ev.id, message: 'Probabilitas event harus bernilai positif.' });
    }
    if (!ev.choices || ev.choices.length === 0) {
      issues.push({ eventId: ev.id, message: 'Event tidak memiliki pilihan.' });
      continue;
    }

    ev.choices.forEach((ch, idx) => {
      if (!ch.label.trim()) {
        issues.push({ eventId: ev.id, message: `Pilihan #${idx} tidak memiliki label.` });
      }
      if (!ch.successEffect?.resultText?.trim()) {
        issues.push({ eventId: ev.id, message: `Pilihan #${idx} tidak memiliki resultText.` });
      }
      if (ch.successChance !== undefined && (ch.successChance < 0 || ch.successChance > 100)) {
        issues.push({ eventId: ev.id, message: `Pilihan #${idx} memiliki successChance di luar 0..100.` });
      }
    });
  }

  return issues;
}
