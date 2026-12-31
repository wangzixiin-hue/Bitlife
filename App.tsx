import React, { useEffect, useState } from 'react';
import { BottomNav, NavTab } from './components/BottomNav';
import { CareerEduView } from './components/CareerEduView';
import { DashboardView } from './components/DashboardView';
import { EventModal } from './components/EventModal';
import { FinanceAssetsView } from './components/FinanceAssetsView';
import { NewLifeModal } from './components/NewLifeModal';
import { ObituaryModal } from './components/ObituaryModal';
import { RelationshipsView } from './components/RelationshipsView';
import { ActivitiesView } from './components/ActivitiesView';
import { TopHeader } from './components/TopHeader';
import {
  applyForJob,
  requestPromotion,
  resignJob,
  retireJob,
  workHarder,
} from './engine/careerSystem';
import {
  buyItem,
  buyStock,
  depositToBank,
  sellBusiness,
  sellItem,
  sellStock,
  startBusiness,
  takeLoan,
  withdrawFromBank,
} from './engine/economySystem';
import { dropOutSchool, enrollUniversity, studyHarder } from './engine/educationSystem';
import { runForNextPoliticalOffice, setFameCareer } from './engine/fameAndPoliticsSystem';
import {
  addLog,
  advanceAge,
  cloneState,
  continueAsHeir,
  createNewGame,
  evaluateAchievements,
  executeActivity,
  resolvePendingEvent,
} from './engine/gameEngine';
import { meetNewPerson, performSocialInteraction } from './engine/relationshipSystem';
import {
  deleteSaveSlot,
  listSaveSlots,
  loadGameState,
  saveGameState,
} from './engine/saveSystem';
import { CustomBirthInput, FameCareer, GameState, SaveSlotMeta } from './types/game';

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [tab, setTab] = useState<NavTab>('dashboard');
  const [showNewLife, setShowNewLife] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [saveSlots, setSaveSlots] = useState<SaveSlotMeta[]>([]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const refreshSlots = async () => {
    const slots = await listSaveSlots();
    setSaveSlots(slots);
  };

  useEffect(() => {
    (async () => {
      const saved = await loadGameState('slot_1');
      if (saved && saved.character) {
        setGameState(saved);
      } else {
        const fresh = createNewGame({}, 'slot_1');
        setGameState(fresh);
        await saveGameState(fresh);
      }
      await refreshSlots();
    })();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!gameState) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'Escape' && showNewLife) {
        setShowNewLife(false);
        return;
      }
      if (gameState.pendingEvent) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < gameState.pendingEvent.choices.length) {
          const ch = gameState.pendingEvent.choices[idx];
          commit(resolvePendingEvent(gameState, ch.id));
        }
        return;
      }
      if ((e.key === 'a' || e.key === 'A' || e.key === 'Enter') && gameState.character.alive && !showNewLife) {
        commit(advanceAge(gameState));
        if (tab !== 'dashboard') setTab('dashboard');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, showNewLife, tab]);

  const commit = (next: GameState, toastMsg?: string) => {
    evaluateAchievements(next);
    setGameState(next);
    void saveGameState(next).then(refreshSlots);
    if (toastMsg) notify(toastMsg);
  };

  if (!gameState) return null;

  const mutate = (
    fn: (draft: GameState) => { ok?: boolean; message?: string } | void,
    category: 'Sistem' | 'Karier' | 'Keuangan' | 'Sosial' | 'Politik' | 'Ketenaran' = 'Sistem',
    title = 'Pembaruan'
  ) => {
    const draft = cloneState(gameState);
    const res = fn(draft);
    if (res && res.message) {
      if (res.ok !== false) addLog(draft, category, title, res.message);
      commit(draft, res.message);
    } else {
      commit(draft);
    }
  };

  const handleStartNewLife = (input: CustomBirthInput) => {
    const fresh = createNewGame(input, gameState.slotId);
    setShowNewLife(false);
    setTab('dashboard');
    commit(fresh, `Selamat datang, ${fresh.character.fullName}!`);
  };

  return (
    <div className="app-shell">
      <TopHeader
        character={gameState.character}
        onSave={() => void saveGameState(gameState).then(() => { refreshSlots(); notify('Game berhasil disimpan!'); })}
        onNewLife={() => setShowNewLife(true)}
      />

      {toast && <div className="toast">{toast}</div>}

      <main className="main-content">
        {tab === 'dashboard' && <DashboardView state={gameState} />}

        {tab === 'career' && (
          <CareerEduView
            state={gameState}
            onStudyHarder={() => mutate((d) => studyHarder(d.character), 'Pendidikan' as 'Sistem', 'Belajar Lebih Giat')}
            onDropOut={() => mutate((d) => dropOutSchool(d.character), 'Pendidikan' as 'Sistem', 'Putus Sekolah')}
            onEnrollUni={(majorId, abroad, sch) =>
              mutate((d) => enrollUniversity(d.character, majorId, { abroad, applyScholarship: sch }), 'Pendidikan' as 'Sistem', 'Pendaftaran Kuliah')
            }
            onApplyJob={(jobId, pct) => mutate((d) => applyForJob(d.character, jobId, pct), 'Karier', 'Lamaran Kerja')}
            onWorkHarder={() => mutate((d) => workHarder(d.character), 'Karier', 'Kerja Keras')}
            onPromote={() => mutate((d) => requestPromotion(d.character), 'Karier', 'Promosi')}
            onResign={() => mutate((d) => resignJob(d.character), 'Karier', 'Mengundurkan Diri')}
            onRetire={() => mutate((d) => retireJob(d.character), 'Karier', 'Pensiun')}
            onRunPolitics={() => mutate((d) => runForNextPoliticalOffice(d.character), 'Politik', 'Kampanye Politik')}
            onSetFame={(fc: FameCareer) => mutate((d) => setFameCareer(d.character, fc), 'Ketenaran', 'Jalur Ketenaran')}
          />
        )}

        {tab === 'finance' && (
          <FinanceAssetsView
            state={gameState}
            onDeposit={(amt) => mutate((d) => depositToBank(d.character, amt), 'Keuangan', 'Setor Bank')}
            onWithdraw={(amt) => mutate((d) => withdrawFromBank(d.character, amt), 'Keuangan', 'Tarik Tunai')}
            onTakeLoan={(amt) => mutate((d) => takeLoan(d.character, amt), 'Keuangan', 'Pinjaman Bank')}
            onBuyItem={(id) => mutate((d) => buyItem(d.character, id, d.world.currentYear), 'Keuangan', 'Pembelian Aset')}
            onSellItem={(id) => mutate((d) => sellItem(d.character, id), 'Keuangan', 'Penjualan Aset')}
            onBuyStock={(sym, amt) => mutate((d) => buyStock(d.character, sym, amt), 'Keuangan', 'Beli Saham')}
            onSellStock={(sym) => mutate((d) => sellStock(d.character, sym), 'Keuangan', 'Jual Saham')}
            onStartBusiness={(sec, name) => mutate((d) => startBusiness(d.character, sec, name, d.world.currentYear), 'Keuangan', 'Bisnis Baru')}
            onSellBusiness={(id) => mutate((d) => sellBusiness(d.character, id), 'Keuangan', 'Jual Bisnis')}
          />
        )}

        {tab === 'relationships' && (
          <RelationshipsView
            state={gameState}
            onMeetNew={() => mutate((d) => meetNewPerson(d.character), 'Sosial', 'Kenalan Baru')}
            onInteract={(npcId, iId) => mutate((d) => performSocialInteraction(d.character, npcId, iId, d.world.currentYear), 'Sosial', 'Interaksi Sosial')}
          />
        )}

        {tab === 'activities' && (
          <ActivitiesView
            state={gameState}
            saveSlots={saveSlots}
            onDoActivity={(id) => {
              const res = executeActivity(gameState, id);
              commit(res.state, res.message);
            }}
            onLoadSlot={async (slotId) => {
              const loaded = await loadGameState(slotId);
              if (loaded) {
                setGameState(loaded);
                setTab('dashboard');
                notify(`Berhasil memuat ${loaded.character.fullName}!`);
              }
            }}
            onDeleteSlot={async (slotId) => {
              await deleteSaveSlot(slotId);
              await refreshSlots();
              notify(`Slot ${slotId} dihapus.`);
            }}
            onSaveAsSlot={async (slotId) => {
              const copy = { ...gameState, slotId };
              await saveGameState(copy);
              await refreshSlots();
              notify(`Tersimpan ke ${slotId}!`);
            }}
          />
        )}
      </main>

      <BottomNav
        active={tab}
        onSelect={setTab}
        onAgeUp={() => {
          const next = advanceAge(gameState);
          commit(next);
          if (tab !== 'dashboard') setTab('dashboard');
        }}
        disabledAge={!gameState.character.alive || Boolean(gameState.pendingEvent)}
      />

      {gameState.pendingEvent && (
        <EventModal
          event={gameState.pendingEvent}
          onChoose={(choiceId) => {
            const next = resolvePendingEvent(gameState, choiceId);
            commit(next);
          }}
        />
      )}

      {gameState.obituary && !gameState.character.alive && (
        <ObituaryModal
          obituary={gameState.obituary}
          onContinueHeir={(heirId) => {
            const next = continueAsHeir(gameState, heirId);
            setTab('dashboard');
            commit(next, `Generasi ke-${next.character.generation} dimulai!`);
          }}
          onNewLife={() => setShowNewLife(true)}
        />
      )}

      {showNewLife && (
        <NewLifeModal
          onStart={handleStartNewLife}
          onCancel={() => setShowNewLife(false)}
        />
      )}
    </div>
  );
}
