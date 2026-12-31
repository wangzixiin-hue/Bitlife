import { ITEMS } from '../data/items';
import { BUSINESS_SECTORS, MARKET_STOCKS } from '../data/world';
import { WORLD_NEWS_EVENTS } from '../data/worldEvents';
import { Character, WorldState } from '../types/game';
import { chance, clamp, computeNetWorth, pickRandom, randInt, spendMoney, uid } from './utils';

export function simulateWorldEconomy(world: WorldState): void {
  world.currentYear += 1;
  const totalProb = WORLD_NEWS_EVENTS.reduce((sum, e) => sum + e.probability, 0);
  let r = Math.random() * totalProb;
  let picked = WORLD_NEWS_EVENTS[0];
  for (const ev of WORLD_NEWS_EVENTS) {
    r -= ev.probability;
    if (r <= 0) {
      picked = ev;
      break;
    }
  }
  world.marketTrend = Math.max(-0.22, Math.min(0.28, world.marketTrend * 0.35 + picked.marketShift));
  world.inflationRate = Math.max(0.015, Math.min(0.09, world.inflationRate * 0.5 + 0.02 + picked.inflationShift));
  world.economyLabel = picked.economyLabel;
  world.globalHeadline = picked.headline;
}

export function simulateCharacterEconomyYear(c: Character, world: WorldState): string[] {
  const logs: string[] = [];

  // Bunga bank
  if (c.bankBalance > 0) {
    const interest = Math.round(c.bankBalance * c.savingsInterestRate);
    c.bankBalance += interest;
  }

  // Gaji & pajak tahunan
  if (c.career && !c.inPrison) {
    const gross = c.career.salary;
    const tax = Math.round(gross * c.taxRate);
    const net = gross - tax;
    c.bankBalance += net;
    logs.push(`Gaji bersih Rp${net.toLocaleString('id-ID')} masuk rekening (pajak Rp${tax.toLocaleString('id-ID')}).`);
  }

  // Biaya hidup tahunan (hanya dewasa mandiri)
  if (c.age >= 18 && !c.inPrison) {
    const baseLiving = c.age <= 25 ? 18_000_000 : 36_000_000;
    const childrenCount = c.npcs.filter((n) => n.relationshipType === 'Anak' && n.alive && n.age < 22).length;
    const totalLiving = Math.round((baseLiving + childrenCount * 15_000_000) * (1 + world.inflationRate));
    c.annualLivingExpense = totalLiving;
    if (!spendMoney(c, totalLiving)) {
      const shortfall = totalLiving - (c.cash + c.bankBalance);
      c.cash = 0;
      c.bankBalance = 0;
      c.loans.push({
        id: uid('debt'),
        label: 'Utang Biaya Hidup',
        principal: shortfall,
        remaining: shortfall,
        annualInterest: 0.1,
        installmentPerYear: Math.round(shortfall / 4),
        yearsLeft: 4,
      });
      logs.push(`Biaya hidup melebihi saldo; selisih Rp${shortfall.toLocaleString('id-ID')} masuk sebagai utang.`);
    }
  }

  // Cicilan pinjaman
  const remainingLoans = [];
  for (const loan of c.loans) {
    const due = Math.min(loan.remaining, loan.installmentPerYear);
    if (spendMoney(c, due)) {
      loan.remaining = Math.max(0, Math.round((loan.remaining - due) * (1 + loan.annualInterest)));
      loan.yearsLeft -= 1;
      if (loan.remaining <= 0) {
        logs.push(`Pinjaman "${loan.label}" telah LUNAS!`);
      } else {
        remainingLoans.push(loan);
      }
    } else {
      loan.remaining = Math.round(loan.remaining * (1 + loan.annualInterest + 0.04));
      c.stats.stres = clamp(c.stats.stres + 8);
      c.stats.reputasi = clamp(c.stats.reputasi - 3);
      remainingLoans.push(loan);
      logs.push(`Gagal membayar cicilan "${loan.label}"! Bunga bertambah.`);
    }
  }
  c.loans = remainingLoans;

  // Perbarui nilai & pemeliharaan barang/properti
  let totalMaint = 0;
  for (const owned of c.ownedItems) {
    const def = ITEMS.find((i) => i.id === owned.itemId);
    const rate = def ? def.appreciationRate + world.marketTrend * 0.2 : -0.05;
    owned.currentValue = Math.max(500_000, Math.round(owned.currentValue * (1 + rate)));
    owned.condition = clamp(owned.condition - randInt(1, 4), 15, 100);
    totalMaint += owned.maintenancePerYear;
  }
  if (totalMaint > 0 && !spendMoney(c, totalMaint)) {
    c.bankBalance -= totalMaint;
    logs.push(`Biaya pemeliharaan aset Rp${totalMaint.toLocaleString('id-ID')} membuat saldo terkoreksi.`);
  }

  // Perbarui harga saham
  for (const holding of c.stocks) {
    const delta = world.marketTrend * 0.55 + (Math.random() - 0.5) * holding.volatility;
    holding.currentPrice = Math.max(100, Math.round(holding.currentPrice * (1 + delta)));
  }

  // Operasional bisnis
  for (const biz of c.businesses) {
    const growth = 1 + world.marketTrend * 0.7 + (Math.random() - 0.45) * 0.22;
    biz.revenuePerYear = Math.max(10_000_000, Math.round(biz.revenuePerYear * growth));
    const profit = biz.revenuePerYear - biz.expensesPerYear;
    c.bankBalance += profit;
    if (profit >= 0) {
      logs.push(`Bisnis "${biz.name}" menghasilkan laba Rp${profit.toLocaleString('id-ID')}.`);
    } else {
      logs.push(`Bisnis "${biz.name}" merugi Rp${Math.abs(profit).toLocaleString('id-ID')}.`);
    }
  }

  // Cek kebangkrutan
  if (c.bankBalance < -25_000_000) {
    c.counters.bankruptcies += 1;
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 18);
    c.stats.stres = clamp(c.stats.stres + 20);
    c.stats.reputasi = clamp(c.stats.reputasi - 12);
    logs.push('Peringatan: Saldo negatif parah! Kamu menghadapi krisis kebangkrutan.');
  }

  // Tracking rekor kekayaan & aset
  const nw = computeNetWorth(c);
  if (nw > c.counters.maxNetWorth) c.counters.maxNetWorth = nw;
  const propCount = c.ownedItems.filter((i) => i.category === 'Rumah' || i.category === 'Apartemen').length;
  const luxCount = c.ownedItems.filter((i) => i.category === 'Mewah').length;
  if (propCount > c.counters.propertiesOwnedMax) c.counters.propertiesOwnedMax = propCount;
  if (luxCount > c.counters.luxuryItemsOwnedMax) c.counters.luxuryItemsOwnedMax = luxCount;

  return logs;
}

export function depositToBank(c: Character, amount: number): { ok: boolean; message: string } {
  if (amount <= 0 || c.cash < amount) return { ok: false, message: 'Uang tunai tidak cukup.' };
  c.cash -= amount;
  c.bankBalance += amount;
  return { ok: true, message: `Berhasil menyetor Rp${amount.toLocaleString('id-ID')} ke rekening bank.` };
}

export function withdrawFromBank(c: Character, amount: number): { ok: boolean; message: string } {
  if (amount <= 0 || c.bankBalance < amount) return { ok: false, message: 'Saldo bank tidak cukup.' };
  c.bankBalance -= amount;
  c.cash += amount;
  return { ok: true, message: `Berhasil menarik Rp${amount.toLocaleString('id-ID')} ke dompet tunai.` };
}

export function takeLoan(c: Character, amount: number, years = 5): { ok: boolean; message: string } {
  if (c.age < 19) return { ok: false, message: 'Usia minimal mengajukan pinjaman adalah 19 tahun.' };
  if (amount <= 0 || amount > 10_000_000_000) return { ok: false, message: 'Nominal pinjaman tidak valid.' };
  const installment = Math.round((amount * (1 + 0.09 * years)) / years);
  c.bankBalance += amount;
  c.loans.push({
    id: uid('loan'),
    label: `Pinjaman Bank ${years} Thn`,
    principal: amount,
    remaining: amount,
    annualInterest: 0.09,
    installmentPerYear: installment,
    yearsLeft: years,
  });
  return { ok: true, message: `Pinjaman Rp${amount.toLocaleString('id-ID')} disetujui! Cicilan Rp${installment.toLocaleString('id-ID')}/thn.` };
}

export function buyItem(c: Character, itemId: string, year: number): { ok: boolean; message: string } {
  const def = ITEMS.find((i) => i.id === itemId);
  if (!def) return { ok: false, message: 'Barang tidak ditemukan.' };
  if (!spendMoney(c, def.price)) return { ok: false, message: `Dana tidak cukup untuk membeli ${def.name}.` };

  c.ownedItems.push({
    instanceId: uid('item'),
    itemId: def.id,
    name: def.name,
    category: def.category,
    purchasePrice: def.price,
    currentValue: def.price,
    maintenancePerYear: def.maintenancePerYear,
    condition: 100,
    yearBought: year,
  });
  c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + Math.round(def.happinessBonus * 0.6));
  c.stats.reputasi = clamp(c.stats.reputasi + Math.round(def.reputationBonus * 0.5));
  return { ok: true, message: `Kamu resmi membeli ${def.name} seharga Rp${def.price.toLocaleString('id-ID')}!` };
}

export function sellItem(c: Character, instanceId: string): { ok: boolean; message: string } {
  const idx = c.ownedItems.findIndex((i) => i.instanceId === instanceId);
  if (idx === -1) return { ok: false, message: 'Aset tidak ditemukan.' };
  const [removed] = c.ownedItems.splice(idx, 1);
  c.bankBalance += removed.currentValue;
  return { ok: true, message: `${removed.name} terjual seharga Rp${removed.currentValue.toLocaleString('id-ID')}.` };
}

export function buyStock(c: Character, symbol: string, investAmount: number): { ok: boolean; message: string } {
  const def = MARKET_STOCKS.find((s) => s.symbol === symbol);
  if (!def) return { ok: false, message: 'Emiten tidak ditemukan.' };
  if (investAmount < 100_000) return { ok: false, message: 'Minimal investasi Rp100.000.' };
  if (!spendMoney(c, investAmount)) return { ok: false, message: 'Saldo tidak mencukupi.' };

  const existing = c.stocks.find((s) => s.symbol === symbol);
  const price = existing ? existing.currentPrice : def.basePrice;
  const shares = investAmount / price;

  if (existing) {
    const totalCost = existing.shares * existing.avgPrice + investAmount;
    existing.shares += shares;
    existing.avgPrice = totalCost / existing.shares;
  } else {
    c.stocks.push({
      symbol: def.symbol,
      name: def.name,
      shares,
      avgPrice: price,
      currentPrice: price,
      volatility: def.volatility,
    });
  }
  c.counters.investmentsMade += 1;
  return { ok: true, message: `Membeli ${def.name} (${symbol}) senilai Rp${investAmount.toLocaleString('id-ID')}.` };
}

export function sellStock(c: Character, symbol: string): { ok: boolean; message: string } {
  const idx = c.stocks.findIndex((s) => s.symbol === symbol);
  if (idx === -1) return { ok: false, message: 'Saham tidak dimiliki.' };
  const [holding] = c.stocks.splice(idx, 1);
  const proceeds = Math.round(holding.shares * holding.currentPrice);
  c.bankBalance += proceeds;
  return { ok: true, message: `Menjual seluruh ${holding.symbol} senilai Rp${proceeds.toLocaleString('id-ID')}.` };
}

export function startBusiness(c: Character, sectorName: string, customName: string, year: number): { ok: boolean; message: string } {
  if (c.age < 18) return { ok: false, message: 'Minimal usia 18 tahun untuk mendirikan bisnis.' };
  const sector = BUSINESS_SECTORS.find((s) => s.name === sectorName) ?? BUSINESS_SECTORS[0];
  if (!spendMoney(c, sector.minCapital)) {
    return { ok: false, message: `Modal minimal untuk ${sector.name} adalah Rp${sector.minCapital.toLocaleString('id-ID')}.` };
  }
  const name = customName.trim() || `${sector.name} ${c.fullName.split(' ')[0]}`;
  const revenue = Math.round(sector.minCapital * (0.55 + sector.baseMargin));
  const expenses = Math.round(sector.minCapital * 0.45);
  c.businesses.push({
    id: uid('biz'),
    name,
    sector: sector.name,
    capital: sector.minCapital,
    revenuePerYear: revenue,
    expensesPerYear: expenses,
    employees: randInt(2, 6),
    reputation: 55,
    yearFounded: year,
  });
  c.counters.businessesFounded += 1;
  c.stats.reputasi = clamp(c.stats.reputasi + 6);
  return { ok: true, message: `Bisnis "${name}" (${sector.name}) resmi beroperasi!` };
}

export function sellBusiness(c: Character, bizId: string): { ok: boolean; message: string } {
  const idx = c.businesses.findIndex((b) => b.id === bizId);
  if (idx === -1) return { ok: false, message: 'Bisnis tidak ditemukan.' };
  const [biz] = c.businesses.splice(idx, 1);
  const saleValue = Math.max(biz.capital * 0.6, biz.capital + (biz.revenuePerYear - biz.expensesPerYear) * 2.5);
  const rounded = Math.round(saleValue);
  c.bankBalance += rounded;
  return { ok: true, message: `Bisnis "${biz.name}" terjual seharga Rp${rounded.toLocaleString('id-ID')}.` };
}
