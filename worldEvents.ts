export interface WorldNewsEvent {
  id: string;
  headline: string;
  economyLabel: 'Resesi' | 'Stabil' | 'Tumbuh' | 'Booming';
  marketShift: number;
  inflationShift: number;
  probability: number;
}

/**
 * Terinspirasi dari struktur worldEvents.js (robert1811/life-simulator),
 * ditulis ulang dalam TypeScript asli agar memengaruhi ekonomi dunia secara nyata.
 */
export const WORLD_NEWS_EVENTS: WorldNewsEvent[] = [
  { id: 'wn_ai_boom', headline: 'Terobosan teknologi AI global memicu lonjakan sektor digital.', economyLabel: 'Booming', marketShift: 0.14, inflationShift: 0.005, probability: 14 },
  { id: 'wn_green_energy', headline: 'Investasi energi hijau mencatat rekor baru di Asia Tenggara.', economyLabel: 'Tumbuh', marketShift: 0.09, inflationShift: -0.002, probability: 14 },
  { id: 'wn_rate_cut', headline: 'Bank sentral menurunkan suku bunga acuan untuk mendorong bisnis.', economyLabel: 'Tumbuh', marketShift: 0.08, inflationShift: 0.006, probability: 13 },
  { id: 'wn_supply_shock', headline: 'Gangguan rantai pasok global menekan biaya logistik dan pangan.', economyLabel: 'Resesi', marketShift: -0.11, inflationShift: 0.018, probability: 10 },
  { id: 'wn_oil_spike', headline: 'Harga energi dunia meningkat tajam akibat ketegangan geopolitik.', economyLabel: 'Resesi', marketShift: -0.09, inflationShift: 0.015, probability: 10 },
  { id: 'wn_tourism_boom', headline: 'Pariwisata internasional pulih pesat dan mendorong ekonomi lokal.', economyLabel: 'Tumbuh', marketShift: 0.07, inflationShift: 0.004, probability: 12 },
  { id: 'wn_stable_year', headline: 'Ekonomi global bergerak stabil dengan inflasi terkendali.', economyLabel: 'Stabil', marketShift: 0.02, inflationShift: -0.004, probability: 15 },
  { id: 'wn_housing_rally', headline: 'Permintaan hunian perkotaan melonjak, nilai properti ikut terkerek.', economyLabel: 'Booming', marketShift: 0.1, inflationShift: 0.008, probability: 12 },
];
