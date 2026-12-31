import React, { useState } from 'react';
import { ChevronRight, UserPlus } from 'lucide-react';
import { SOCIAL_INTERACTIONS } from '../data/socialInteractions';
import { GameState, NPC } from '../types/game';
import { formatRp } from '../engine/utils';

interface Props {
  state: GameState;
  onMeetNew: () => void;
  onInteract: (npcId: string, interactionId: string) => void;
}

export const RelationshipsView: React.FC<Props> = ({ state, onMeetNew, onInteract }) => {
  const c = state.character;
  const [selectedNpc, setSelectedNpc] = useState<NPC | null>(null);

  const living = c.npcs.filter((n) => n.alive);
  const family = living.filter((n) => ['Ayah', 'Ibu', 'Saudara', 'Pasangan', 'Anak', 'Cucu', 'Keluarga Besar'].includes(n.relationshipType));
  const social = living.filter((n) => !family.includes(n));

  const renderNpcRow = (npc: NPC) => (
    <button key={npc.id} className="list-row" onClick={() => setSelectedNpc(npc)}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
        <div
          className="avatar-circle"
          style={{
            width: 38,
            height: 38,
            fontSize: 13,
            background: `hsl(${npc.avatarHue}, 62%, 44%)`,
          }}
        >
          {npc.name.split(' ').slice(0, 2).map((p) => p[0]).join('')}
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="row-title">{npc.name}</div>
          <div className="row-sub" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="row-badge blue" style={{ padding: '2px 6px', fontSize: 10 }}>{npc.relationshipType}</span>
            <span>{npc.age} thn • {npc.personality}</span>
          </div>
          <div className="bar-track" style={{ marginTop: 5, height: 6 }}>
            <div className="bar-fill" style={{ width: `${npc.bond}%`, background: 'linear-gradient(90deg, #6366f1, #34d399)' }} />
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 12, fontWeight: 800, color: '#93c5fd' }}>{npc.bond}%</span>
        <ChevronRight size={16} color="#8f9bb3" />
      </div>
    </button>
  );

  return (
    <div>
      <button className="list-row card" style={{ marginBottom: 12 }} onClick={onMeetNew}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UserPlus size={18} color="#60a5fa" />
          </div>
          <div>
            <div className="row-title">Kenali Orang Baru</div>
            <div className="row-sub">Teman, rekan kerja, atau calon pasangan</div>
          </div>
        </div>
        <ChevronRight size={16} color="#8f9bb3" />
      </button>

      <div className="list-group">
        <div className="list-group-header">Keluarga & Silsilah ({family.length})</div>
        {family.length > 0 ? family.map(renderNpcRow) : <div className="list-row"><span className="row-sub">Belum ada anggota keluarga tercatat.</span></div>}
      </div>

      {social.length > 0 && (
        <div className="list-group">
          <div className="list-group-header">Lingkaran Sosial ({social.length})</div>
          {social.map(renderNpcRow)}
        </div>
      )}

      {state.dynastyHistory.length > 0 && (
        <div className="list-group">
          <div className="list-group-header">Arsip Dinasti ({state.dynastyHistory.length} Generasi)</div>
          {state.dynastyHistory.map((d) => (
            <div key={`${d.generation}_${d.name}`} className="list-row">
              <div>
                <div className="row-title">Gen {d.generation}: {d.name}</div>
                <div className="row-sub">{d.birthYear}–{d.deathYear} ({d.ageAtDeath} thn) • {d.highestCareer}</div>
              </div>
              <span className="row-badge green">{formatRp(d.netWorth)}</span>
            </div>
          ))}
        </div>
      )}

      {selectedNpc && (
        <div className="modal-backdrop" onClick={() => setSelectedNpc(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 800 }}>{selectedNpc.name}</h3>
                <div className="row-sub">
                  {selectedNpc.relationshipType} • {selectedNpc.age} thn • {selectedNpc.occupation}
                </div>
                <div className="row-sub">
                  Sifat: {selectedNpc.personality} • Kota: {selectedNpc.city} • Ikatan {selectedNpc.bond}% • Kepercayaan {selectedNpc.trust}%
                </div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedNpc(null)}>Tutup</button>
            </div>

            <div style={{ maxHeight: 340, overflowY: 'auto' }}>
              {SOCIAL_INTERACTIONS.filter(
                (si) => si.targetTypes.includes(selectedNpc.relationshipType) && c.age >= si.minAge
              ).slice(0, 28).map((si) => (
                <button
                  key={si.id}
                  className="list-row"
                  style={{ padding: '9px 6px' }}
                  onClick={() => {
                    onInteract(selectedNpc.id, si.id);
                    setSelectedNpc(null);
                  }}
                >
                  <div>
                    <div className="row-title" style={{ fontSize: 13 }}>{si.label}</div>
                    <div className="row-sub">{si.description}</div>
                  </div>
                  <span className="row-badge">{si.cost > 0 ? formatRp(si.cost) : 'Gratis'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
