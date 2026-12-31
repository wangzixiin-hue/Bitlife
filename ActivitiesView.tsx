import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { ACTIVITIES } from '../data/activities';
import { listGraveyard } from '../engine/graveyard';
import { GameState, SaveSlotMeta } from '../types/game';
import { formatRp } from '../engine/utils';

interface Props {
  state: GameState;
  saveSlots: SaveSlotMeta[];
  onDoActivity: (activityId: string) => void;
  onLoadSlot: (slotId: string) => void;
  onDeleteSlot: (slotId: string) => void;
  onSaveAsSlot: (slotId: string) => void;
}

export const ActivitiesView: React.FC<Props> = ({
  state,
  saveSlots,
  onDoActivity,
  onLoadSlot,
  onDeleteSlot,
  onSaveAsSlot,
}) => {
  const [subTab, setSubTab] = useState<'aktivitas' | 'prestasi' | 'makam' | 'simpan'>('aktivitas');
  const c = state.character;
  const graveyard = listGraveyard();

  const grouped = ACTIVITIES.reduce<Record<string, typeof ACTIVITIES>>((acc, a) => {
    if (!acc[a.category]) acc[a.category] = [];
    acc[a.category].push(a);
    return acc;
  }, {});

  return (
    <div>
      <div className="tabs-row">
        <button className={`tab-chip ${subTab === 'aktivitas' ? 'active' : ''}`} onClick={() => setSubTab('aktivitas')}>
          Aktivitas ({ACTIVITIES.length})
        </button>
        <button className={`tab-chip ${subTab === 'prestasi' ? 'active' : ''}`} onClick={() => setSubTab('prestasi')}>
          Prestasi ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
        </button>
        <button className={`tab-chip ${subTab === 'makam' ? 'active' : ''}`} onClick={() => setSubTab('makam')}>
          Makam ({graveyard.length})
        </button>
        <button className={`tab-chip ${subTab === 'simpan' ? 'active' : ''}`} onClick={() => setSubTab('simpan')}>
          Slot Simpan
        </button>
      </div>

      {subTab === 'aktivitas' &&
        Object.entries(grouped).map(([category, list]) => (
          <div key={category} className="list-group">
            <div className="list-group-header">
              <span>{category}</span>
              <span style={{ color: '#60a5fa' }}>{list.length}</span>
            </div>
            {list.map((act) => {
              const allowed = c.age >= act.minAge && (!act.maxAge || c.age <= act.maxAge);
              return (
                <button
                  key={act.id}
                  className="list-row"
                  style={{ opacity: allowed ? 1 : 0.45 }}
                  onClick={() => onDoActivity(act.id)}
                >
                  <div>
                    <div className="row-title">{act.label}</div>
                    <div className="row-sub">
                      {act.description} • {act.timeLabel}
                      {!allowed ? ` • Min ${act.minAge} thn` : ''}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`row-badge ${act.crimeRisk ? 'rose' : act.cost > 0 ? 'amber' : 'green'}`}>
                      {act.cost > 0 ? formatRp(act.cost) : act.crimeRisk ? `Risiko ${act.crimeRisk}%` : 'Gratis'}
                    </span>
                    <ChevronRight size={16} color="#8f9bb3" />
                  </div>
                </button>
              );
            })}
          </div>
        ))}

      {subTab === 'prestasi' && (
        <div className="list-group">
          <div className="list-group-header">
            Daftar Achievement ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </div>
          {ACHIEVEMENTS.map((ach) => {
            const done = state.unlockedAchievements.includes(ach.id);
            return (
              <div key={ach.id} className="list-row" style={{ opacity: done ? 1 : 0.55 }}>
                <div>
                  <div className="row-title">{done ? '🏆 ' : ''}{ach.title}</div>
                  <div className="row-sub">{ach.description} • {ach.category}</div>
                </div>
                <span className={`row-badge ${done ? 'green' : ''}`}>{done ? 'Selesai' : 'Terkunci'}</span>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'makam' && (
        <div className="list-group">
          <div className="list-group-header">Arsip Kehidupan Terdahulu ({graveyard.length})</div>
          {graveyard.length === 0 ? (
            <div className="list-row">
              <span className="row-sub">Belum ada karakter yang wafat. Riwayat leluhur akan tercatat otomatis di sini.</span>
            </div>
          ) : (
            graveyard.map((g) => (
              <div key={g.id} className="list-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="row-title">Gen {g.generation}: {g.name} ({g.age} thn)</div>
                  <span className="row-badge green">{formatRp(g.netWorth)}</span>
                </div>
                <div className="row-sub">{g.city}, {g.country} • Wafat {g.yearDied} karena {g.causeOfDeath}</div>
                <div className="row-sub" style={{ fontStyle: 'italic' }}>"{g.epitaph}"</div>
                {g.ribbons.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 2 }}>
                    {g.ribbons.slice(0, 5).map((r) => (
                      <span key={r} className="row-badge amber" style={{ fontSize: 10 }}>{r}</span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'simpan' && (
        <div>
          <div className="card">
            <div className="row-title" style={{ marginBottom: 8 }}>Simpan ke Slot Baru</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {['slot_1', 'slot_2', 'slot_3'].map((slot, i) => (
                <button key={slot} className="btn btn-primary btn-sm" onClick={() => onSaveAsSlot(slot)}>
                  Slot {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="list-group">
            <div className="list-group-header">Data Tersimpan ({saveSlots.length})</div>
            {saveSlots.map((s) => (
              <div key={s.slotId} className="list-row">
                <div>
                  <div className="row-title">{s.characterName} (Gen {s.generation})</div>
                  <div className="row-sub">Usia {s.age} thn • {formatRp(s.netWorth)} • {s.slotId}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-blue btn-sm" onClick={() => onLoadSlot(s.slotId)}>Muat</button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDeleteSlot(s.slotId)}>Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
