import { Character, EventChoice } from '../types/game';
import { formatRp } from './utils';

export interface ChoicePreview {
  costLabel: string | null;
  isAffordable: boolean;
  cashDelta: number;
}

/**
 * Diadaptasi dari pola choicePreview.ts (Criskroon/life-simulator).
 * Menampilkan pratinjau dampak biaya/pendapatan pilihan pada EventModal
 * dan menandai apakah pemain mampu membayar biaya tersebut.
 */
export function getChoicePreview(choice: EventChoice, c: Character): ChoicePreview {
  const cashDelta = (choice.successEffect.cash ?? 0) + (choice.successEffect.bank ?? 0);
  if (cashDelta === 0) {
    return { costLabel: null, isAffordable: true, cashDelta: 0 };
  }
  const totalFunds = c.cash + c.bankBalance;
  const isAffordable = cashDelta >= 0 || totalFunds >= Math.abs(cashDelta);
  const sign = cashDelta > 0 ? '+' : '';
  return {
    costLabel: `${sign}${formatRp(cashDelta)}`,
    isAffordable,
    cashDelta,
  };
}
