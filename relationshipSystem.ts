import { SOCIAL_INTERACTIONS } from '../data/socialInteractions';
import { Character, NPC } from '../types/game';
import { createNpc } from './npcSystem';
import { chance, clamp, randInt, spendMoney } from './utils';

export function meetNewPerson(c: Character): { ok: boolean; npc?: NPC; message: string } {
  const ageMin = Math.max(5, c.age - 6);
  const ageMax = Math.max(ageMin + 2, c.age + 8);
  const relType = c.career && chance(35) ? 'Rekan Kerja' : chance(70) ? 'Teman' : 'Kenalan';
  const npc = createNpc(c.country, c.city, relType, randInt(ageMin, ageMax), c.generation, {
    bond: randInt(35, 62),
    trust: randInt(38, 65),
  });
  c.npcs.push(npc);
  const friendCount = c.npcs.filter((n) => n.alive && n.relationshipType === 'Teman').length;
  if (friendCount > c.counters.maxFriendsCount) c.counters.maxFriendsCount = friendCount;
  return {
    ok: true,
    npc,
    message: `Kamu bertemu ${npc.name} (${npc.age} thn, ${npc.occupation}, sifat ${npc.personality}).`,
  };
}

export function performSocialInteraction(
  c: Character,
  npcId: string,
  interactionId: string,
  year: number
): { ok: boolean; message: string } {
  const npc = c.npcs.find((n) => n.id === npcId && n.alive);
  if (!npc) return { ok: false, message: 'Orang tersebut tidak ditemukan.' };
  const inter = SOCIAL_INTERACTIONS.find((s) => s.id === interactionId);
  if (!inter) return { ok: false, message: 'Interaksi tidak tersedia.' };
  if (c.age < inter.minAge) return { ok: false, message: `Usia minimal ${inter.minAge} tahun untuk interaksi ini.` };
  if (inter.cost > 0 && !spendMoney(c, inter.cost)) {
    return { ok: false, message: `Dana tidak cukup (butuh Rp${inter.cost.toLocaleString('id-ID')}).` };
  }

  c.stats.energi = clamp(c.stats.energi - inter.energyCost);
  const bondDelta = randInt(inter.bondDelta[0], inter.bondDelta[1]);
  const trustDelta = randInt(inter.trustDelta[0], inter.trustDelta[1]);

  // Kepribadian memengaruhi respons
  const personalityBonus =
    npc.personality === 'Ramah' || npc.personality === 'Empatik' ? 2 : npc.personality === 'Keras Kepala' ? -1 : 0;

  npc.bond = clamp(npc.bond + bondDelta + (bondDelta > 0 ? personalityBonus : 0));
  npc.trust = clamp(npc.trust + trustDelta);
  c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + inter.happinessDelta);
  c.stats.reputasi = clamp(c.stats.reputasi + inter.reputationDelta);

  let extraMsg = '';

  if (inter.specialAction === 'date') {
    const existingPartner = c.npcs.find((n) => n.alive && (n.relationshipType === 'Pacar' || n.relationshipType === 'Pasangan'));
    if (existingPartner) {
      return { ok: false, message: `Kamu sudah memiliki hubungan dengan ${existingPartner.name}.` };
    }
    if (npc.bond >= 50 || chance(60)) {
      npc.relationshipType = 'Pacar';
      extraMsg = ` ${npc.name} menerima pernyataan cintamu! Kalian resmi berpacaran.`;
    } else {
      extraMsg = ` ${npc.name} merasa kalian lebih cocok berteman untuk saat ini.`;
    }
  } else if (inter.specialAction === 'propose' || inter.specialAction === 'marry') {
    if (npc.bond >= 65 || chance(70)) {
      npc.relationshipType = 'Pasangan';
      c.counters.marriages += 1;
      if (npc.bond >= 90) c.counters.marriedOnceTo100Bond = true;
      extraMsg = ` Selamat! Kamu resmi menikah dengan ${npc.name}!`;
    } else {
      extraMsg = ` ${npc.name} belum siap menikah. Coba tingkatkan keakraban kalian terlebih dahulu.`;
    }
  } else if (inter.specialAction === 'divorce') {
    npc.relationshipType = 'Mantan';
    c.counters.divorces += 1;
    extraMsg = ` Kamu resmi bercerai dengan ${npc.name}.`;
  } else if (inter.specialAction === 'affair') {
    c.counters.affairs += 1;
    const spouse = c.npcs.find((n) => n.alive && n.relationshipType === 'Pasangan');
    if (spouse && chance(45)) {
      spouse.bond = clamp(spouse.bond - 35);
      spouse.trust = clamp(spouse.trust - 45);
      extraMsg = ` Rahasiamu terbongkar! ${spouse.name} sangat kecewa padamu.`;
    } else {
      extraMsg = ` Pertemuan rahasia dengan ${npc.name} tidak diketahui siapa pun.`;
    }
  } else if (inter.specialAction === 'have_child' || inter.specialAction === 'adopt_child') {
    const childLastName = c.fullName.split(' ').slice(-1)[0];
    const child = createNpc(c.country, c.city, 'Anak', 0, c.generation + 1, {
      lastName: childLastName,
      occupation: 'Balita',
      wealth: 0,
      bond: randInt(80, 98),
      trust: randInt(82, 98),
    });
    c.npcs.push(child);
    if (inter.specialAction === 'adopt_child') c.counters.childrenAdopted += 1;
    else c.counters.childrenHad += 1;
    extraMsg = ` Selamat datang di dunia, ${child.name}! Keluarga kecilmu bertambah bahagia.`;
  } else if (inter.specialAction === 'cut_ties') {
    npc.relationshipType = 'Mantan';
    extraMsg = ` Kamu memutuskan menjaga jarak dari ${npc.name}.`;
  } else if (inter.specialAction === 'reconcile') {
    if (npc.relationshipType === 'Musuh') npc.relationshipType = 'Kenalan';
    extraMsg = ` Kalian berdamai dan siap membuka lembaran baru.`;
  } else if (inter.specialAction === 'become_enemy') {
    npc.relationshipType = 'Musuh';
    extraMsg = ` ${npc.name} kini menjadi musuhmu.`;
  } else if (inter.specialAction === 'befriend') {
    npc.relationshipType = 'Teman';
    extraMsg = ` ${npc.name} kini resmi menjadi sahabatmu.`;
  } else if (inter.specialAction === 'ask_money') {
    if (npc.bond >= 55 && npc.wealth >= 1_000_000 && chance(65)) {
      const gift = Math.min(25_000_000, Math.round(npc.wealth * 0.08));
      c.cash += gift;
      npc.wealth = Math.max(0, npc.wealth - gift);
      extraMsg = ` ${npc.name} memberimu bantuan sebesar Rp${gift.toLocaleString('id-ID')}.`;
    } else {
      extraMsg = ` ${npc.name} belum bisa membantu secara finansial saat ini.`;
    }
  }

  npc.history.push(`${inter.label} (${year})`);
  if (npc.history.length > 10) npc.history.shift();

  return {
    ok: true,
    message: `${inter.label} bersama ${npc.name} (Ikatan ${bondDelta >= 0 ? '+' : ''}${bondDelta}, Kepercayaan ${trustDelta >= 0 ? '+' : ''}${trustDelta}).${extraMsg}`,
  };
}
