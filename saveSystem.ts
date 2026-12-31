import { GameState, SaveSlotMeta } from '../types/game';
import { computeNetWorth } from './utils';

const DB_NAME = 'ultimate_life_sim_db';
const DB_VERSION = 1;
const STORE_NAME = 'saves';
const LS_PREFIX = 'uls_slot_';

function openDB(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'slotId' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveGameState(state: GameState): Promise<void> {
  const payload: GameState = { ...state, lastSavedAt: new Date().toISOString() };
  try {
    const db = await openDB();
    if (db) {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(payload);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      return;
    }
  } catch {
    // Fallback ke localStorage
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(`${LS_PREFIX}${payload.slotId}`, JSON.stringify(payload));
    } catch {
      // Abaikan quota error
    }
  }
}

export async function loadGameState(slotId: string): Promise<GameState | null> {
  try {
    const db = await openDB();
    if (db) {
      const result = await new Promise<GameState | undefined>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(slotId);
        req.onsuccess = () => resolve(req.result as GameState | undefined);
        req.onerror = () => resolve(undefined);
      });
      if (result) return result;
    }
  } catch {
    // Fallback
  }
  if (typeof localStorage !== 'undefined') {
    const raw = localStorage.getItem(`${LS_PREFIX}${slotId}`);
    if (raw) {
      try {
        return JSON.parse(raw) as GameState;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export async function listSaveSlots(): Promise<SaveSlotMeta[]> {
  const states: GameState[] = [];
  try {
    const db = await openDB();
    if (db) {
      const all = await new Promise<GameState[]>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve((req.result as GameState[]) ?? []);
        req.onerror = () => resolve([]);
      });
      states.push(...all);
    }
  } catch {
    // Fallback
  }
  if (states.length === 0 && typeof localStorage !== 'undefined') {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LS_PREFIX)) {
        try {
          const parsed = JSON.parse(localStorage.getItem(key) ?? '') as GameState;
          if (parsed?.character) states.push(parsed);
        } catch {
          // Abaikan entry rusak
        }
      }
    }
  }
  return states
    .map((s) => ({
      slotId: s.slotId,
      characterName: s.character.fullName,
      age: s.character.age,
      generation: s.character.generation,
      netWorth: computeNetWorth(s.character),
      city: s.character.city,
      lastSavedAt: s.lastSavedAt,
      alive: s.character.alive,
    }))
    .sort((a, b) => b.lastSavedAt.localeCompare(a.lastSavedAt));
}

export async function deleteSaveSlot(slotId: string): Promise<void> {
  try {
    const db = await openDB();
    if (db) {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(slotId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }
  } catch {
    // Abaikan
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(`${LS_PREFIX}${slotId}`);
  }
}
