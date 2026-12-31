export type Gender = 'Laki-laki' | 'Perempuan';

export type AgeStage =
  | 'bayi'
  | 'anak'
  | 'remaja'
  | 'dewasa_muda'
  | 'dewasa'
  | 'paruh_baya'
  | 'lansia';

export type FamilyBackgroundId =
  | 'miskin'
  | 'sederhana'
  | 'menengah'
  | 'kaya'
  | 'miliarder'
  | 'terkenal'
  | 'pejabat'
  | 'pengusaha'
  | 'kriminal';

export type EducationLevel =
  | 'Belum Sekolah'
  | 'TK'
  | 'SD'
  | 'SMP'
  | 'SMA'
  | 'SMK'
  | 'Universitas'
  | 'Lulus S1'
  | 'Putus Sekolah';

export type CareerCategory =
  | 'Medis'
  | 'Hukum'
  | 'Pendidikan'
  | 'Teknologi'
  | 'Bisnis'
  | 'Pemerintahan'
  | 'Militer'
  | 'Kepolisian'
  | 'Hiburan'
  | 'Olahraga'
  | 'Transportasi'
  | 'Umum'
  | 'Kriminal';

export type ItemCategory =
  | 'Rumah'
  | 'Apartemen'
  | 'Mobil'
  | 'Motor'
  | 'Kapal'
  | 'Pesawat'
  | 'Mewah';

export type EventCategory =
  | 'Keluarga'
  | 'Pendidikan'
  | 'Pekerjaan'
  | 'Percintaan'
  | 'Persahabatan'
  | 'Keuangan'
  | 'Kesehatan'
  | 'Kecelakaan'
  | 'Kriminalitas'
  | 'Politik'
  | 'Ketenaran'
  | 'Bisnis'
  | 'Warisan'
  | 'Sehari-hari';

export type RelationshipType =
  | 'Ayah'
  | 'Ibu'
  | 'Saudara'
  | 'Teman'
  | 'Musuh'
  | 'Pacar'
  | 'Pasangan'
  | 'Mantan'
  | 'Anak'
  | 'Cucu'
  | 'Rekan Kerja'
  | 'Atasan'
  | 'Keluarga Besar'
  | 'Kenalan';

export type PoliticalRank =
  | 'Tidak Aktif'
  | 'Aktivis'
  | 'Anggota Partai'
  | 'Anggota Dewan'
  | 'Wali Kota'
  | 'Gubernur'
  | 'Menteri'
  | 'Presiden';

export type FameCareer =
  | 'Tidak Ada'
  | 'Aktor'
  | 'Penyanyi'
  | 'Atlet'
  | 'Influencer'
  | 'Pengusaha Terkenal'
  | 'Tokoh Masyarakat'
  | 'Politikus';

export interface CharacterStats {
  kesehatan: number;    // 0-100
  kebahagiaan: number;  // 0-100
  kecerdasan: number;   // 0-100
  penampilan: number;   // 0-100
  energi: number;       // 0-100
  stres: number;        // 0-100
  kebugaran: number;    // 0-100
  reputasi: number;     // 0-100
}

export interface FamilyBackground {
  id: FamilyBackgroundId;
  label: string;
  description: string;
  startingCashRange: [number, number];
  startingBankRange: [number, number];
  socialStatus: string;
  statBonuses: Partial<CharacterStats>;
  riskNote: string;
}

export interface PersonalityTrait {
  id: string;
  label: string;
  description: string;
}

export interface MajorDefinition {
  id: string;
  name: string;
  faculty: string;
  tuitionPerYear: number;
  difficulty: number;
  requiredSmarts: number;
  careerCategories: CareerCategory[];
}

export interface JobDefinition {
  id: string;
  title: string;
  category: CareerCategory;
  minEducation: EducationLevel;
  requiredMajors?: string[];
  minSmarts: number;
  minFitness?: number;
  minLooks?: number;
  minReputation?: number;
  baseSalary: number;
  workHours: number;
  difficulty: number;
  risk: number;          // 0-100
  fireChance: number;    // 0-100 per tahun
  retirementAge: number;
  promotionTo?: string;
}

export interface ItemDefinition {
  id: string;
  name: string;
  category: ItemCategory;
  price: number;
  maintenancePerYear: number;
  happinessBonus: number;
  reputationBonus: number;
  appreciationRate: number; // positif = naik harga, negatif = depresiasi
  description: string;
}

export interface OwnedItem {
  instanceId: string;
  itemId: string;
  name: string;
  category: ItemCategory;
  purchasePrice: number;
  currentValue: number;
  maintenancePerYear: number;
  condition: number; // 0-100
  yearBought: number;
}

export interface StockHolding {
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  volatility: number;
}

export interface Business {
  id: string;
  name: string;
  sector: string;
  capital: number;
  revenuePerYear: number;
  expensesPerYear: number;
  employees: number;
  reputation: number;
  yearFounded: number;
}

export interface Loan {
  id: string;
  label: string;
  principal: number;
  remaining: number;
  annualInterest: number;
  installmentPerYear: number;
  yearsLeft: number;
}

export interface ActiveEducation {
  level: EducationLevel;
  schoolName: string;
  majorId?: string;
  majorName?: string;
  grade: number;          // 0-100
  yearsInLevel: number;
  totalYears: number;
  scholarship: boolean;
  abroad: boolean;
  suspended: boolean;
  repeatedCount: number;
}

export interface ActiveCareer {
  jobId: string;
  title: string;
  category: CareerCategory;
  salary: number;
  workHours: number;
  performance: number; // 0-100
  yearsInRole: number;
  bossName: string;
  coworkerNames: string[];
  risk: number;
  fireChance: number;
  retirementAge: number;
  promotionTo?: string;
}

export interface NPC {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  occupation: string;
  personality: string;
  city: string;
  wealth: number;
  health: number;
  relationshipType: RelationshipType;
  bond: number;      // 0-100
  trust: number;     // 0-100
  alive: boolean;
  isHeirEligible?: boolean;
  generation: number;
  history: string[];
  avatarHue: number;
  spouseId?: string;
}

export interface SocialInteractionDefinition {
  id: string;
  label: string;
  category: string;
  targetTypes: RelationshipType[];
  cost: number;
  energyCost: number;
  bondDelta: [number, number];
  trustDelta: [number, number];
  happinessDelta: number;
  reputationDelta: number;
  specialAction?:
    | 'date'
    | 'propose'
    | 'marry'
    | 'divorce'
    | 'affair'
    | 'have_child'
    | 'adopt_child'
    | 'cut_ties'
    | 'reconcile'
    | 'become_enemy'
    | 'befriend'
    | 'ask_money';
  minAge: number;
  description: string;
}

export interface ActivityDefinition {
  id: string;
  label: string;
  category:
    | 'Kesehatan & Kebugaran'
    | 'Pendidikan & Skill'
    | 'Keuangan & Bisnis'
    | 'Hiburan & Gaya Hidup'
    | 'Sosial & Keluarga'
    | 'Kriminalitas'
    | 'Politik & Ketenaran';
  cost: number;
  energyCost: number;
  timeLabel: string;
  minAge: number;
  maxAge?: number;
  statEffects: Partial<CharacterStats>;
  cashRange?: [number, number];
  fameDelta?: number;
  followersDelta?: number;
  crimeRisk?: number;
  description: string;
  icon: string;
}

export interface EventChoiceEffect {
  stats?: Partial<CharacterStats>;
  cash?: number;
  bank?: number;
  fame?: number;
  followers?: number;
  criminalRecordAdd?: string;
  jailYears?: number;
  diseaseAdd?: string;
  diseaseCure?: boolean;
  bondDelta?: number;
  trustDelta?: number;
  resultText: string;
}

export interface EventChoice {
  id: string;
  label: string;
  successChance?: number; // 0-100
  successEffect: EventChoiceEffect;
  failureEffect?: EventChoiceEffect;
}

export interface LifeEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  minAge: number;
  maxAge: number;
  probability: number; // bobot 1-100
  cooldownYears?: number;
  triggerCondition?: {
    hasJob?: boolean;
    inSchool?: boolean;
    hasPartner?: boolean;
    hasChildren?: boolean;
    minCash?: number;
    minFame?: number;
    inPolitics?: boolean;
    hasBusiness?: boolean;
    inPrison?: boolean;
  };
  choices: EventChoice[];
  icon: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  conditionKey: string;
}

export interface LifeLogEntry {
  id: string;
  age: number;
  year: number;
  category: EventCategory | 'Sistem' | 'Karier' | 'Keuangan' | 'Sosial' | 'Kriminalitas' | 'Politik' | 'Ketenaran';
  title: string;
  text: string;
  deltaSummary?: string;
}

export interface CrimeRecord {
  year: number;
  age: number;
  offense: string;
  penalty: string;
}

export interface PoliticalState {
  rank: PoliticalRank;
  party: string;
  approval: number; // 0-100
  campaignBudget: number;
  termsServed: number;
  scandals: number;
  policiesPassed: string[];
}

export interface FameState {
  career: FameCareer;
  popularity: number; // 0-100
  followers: number;
  fans: number;
  sponsors: number;
  scandals: number;
}

export interface DynastyRecord {
  generation: number;
  name: string;
  birthYear: number;
  deathYear: number;
  ageAtDeath: number;
  highestCareer: string;
  netWorth: number;
  childrenCount: number;
  causeOfDeath: string;
}

export interface Obituary {
  name: string;
  gender: Gender;
  country: string;
  city: string;
  ageAtDeath: number;
  birthYear: number;
  deathYear: number;
  causeOfDeath: string;
  highestCareer: string;
  netWorth: number;
  inheritanceAmount: number;
  inheritanceTax: number;
  childrenCount: number;
  spouseName?: string;
  achievementsUnlocked: number;
  generation: number;
  heirs: { id: string; name: string; age: number; relation: string }[];
  epitaph: string;
}

export interface WorldState {
  currentYear: number;
  inflationRate: number;      // misal 0.032 = 3.2%
  marketTrend: number;        // -0.2 sampai +0.25
  economyLabel: 'Resesi' | 'Stabil' | 'Tumbuh' | 'Booming';
  globalHeadline: string;
}

export interface LifetimeCounters {
  activitiesDone: number;
  eventsResolved: number;
  jobsHeld: number;
  promotions: number;
  crimesCommitted: number;
  arrests: number;
  yearsInPrison: number;
  marriages: number;
  divorces: number;
  affairs: number;
  childrenHad: number;
  childrenAdopted: number;
  businessesFounded: number;
  investmentsMade: number;
  scholarshipsWon: number;
  studiedAbroad: boolean;
  bankruptcies: number;
  donationsMade: number;
  scandalsSurvived: number;
  maxNetWorth: number;
  highestCareerTitle: string;
  highestCareerSalary: number;
  electionsWon: number;
  diedOfOldAge: boolean;
  marriedOnceTo100Bond: boolean;
  maxFriendsCount: number;
  hospitalVisits: number;
  surgeriesDone: number;
  propertiesOwnedMax: number;
  luxuryItemsOwnedMax: number;
}

export interface Character {
  id: string;
  fullName: string;
  gender: Gender;
  country: string;
  city: string;
  birthDate: string;
  birthYear: number;
  age: number;
  generation: number;
  backgroundId: FamilyBackgroundId;
  socialStatus: string;
  personality: string[];
  talent: string;
  stats: CharacterStats;
  cash: number;
  bankBalance: number;
  savingsInterestRate: number;
  annualLivingExpense: number;
  taxRate: number;
  diseases: string[];
  education: ActiveEducation | null;
  highestEducation: EducationLevel;
  completedMajorId?: string;
  completedMajorName?: string;
  career: ActiveCareer | null;
  retired: boolean;
  ownedItems: OwnedItem[];
  stocks: StockHolding[];
  businesses: Business[];
  loans: Loan[];
  npcs: NPC[];
  fame: FameState;
  politics: PoliticalState;
  criminalRecord: CrimeRecord[];
  wantedLevel: number; // 0-100
  inPrison: boolean;
  prisonYearsLeft: number;
  alive: boolean;
  causeOfDeath?: string;
  counters: LifetimeCounters;
}

export interface GameState {
  version: string;
  slotId: string;
  character: Character;
  world: WorldState;
  log: LifeLogEntry[];
  pendingEvent: LifeEvent | null;
  recentEventIds: { id: string; age: number }[];
  unlockedAchievements: string[];
  dynastyHistory: DynastyRecord[];
  obituary: Obituary | null;
  lastSavedAt: string;
  totalYearsSimulated: number;
}

export interface SaveSlotMeta {
  slotId: string;
  characterName: string;
  age: number;
  generation: number;
  netWorth: number;
  city: string;
  lastSavedAt: string;
  alive: boolean;
}

export interface CustomBirthInput {
  fullName?: string;
  gender?: Gender;
  country?: string;
  city?: string;
  backgroundId?: FamilyBackgroundId;
  talent?: string;
}
