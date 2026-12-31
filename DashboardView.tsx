import React from 'react';
import { GameState } from '../types/game';
import { getLifeAdvice } from '../engine/lifeAdvisor';
import { computeEarnedRibbons } from '../engine/ribbons';
import { computeNetWorth, formatRp } from '../engine/utils';

interface Props {
  state: GameState;
}

const STAT_META: { key: keyof GameState['character']['stats']; label: string; color: string; invert?: boolean }[] = [
  { key: 'kesehatan', label: 'Kesehatan', color: '#10b981' },
  { key: 'kebahagiaan', label: 'Kebahagiaan', color: '#3b82f6' },
  { key: 'kecerdasan', label: 'Kecerdasan', color: '#8b5cf6' },
  { key: 'penampilan', label: 'Penampilan', color: '#ec4899' },
  { key: 'energi', label: 'Energi', color: '#06b6d4' },
  { key: 'kebugaran', label: 'Kebugaran', color: '#22c55e' },
  { key: 'reputasi', label: 'Reputasi', color: '#f59e0b' },
  { key: 'stres', label: 'Stres', color: '#f43f5e', invert: true },
];

export const DashboardView: React.FC<Props> = ({ state }) => {
  const c = state.character;
  const nw = computeNetWorth(c);
  const advice = getLifeAdvice(state);
  const ribbons = computeEarnedRibbons(state);

  const adviceBorder =
    advice.priority === 'kritis' ? '#f43f5e' : advice.priority === 'peringatan' ? '#f59e0b' : '#10b981';

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <span>Statistik Karakter</span>
          <span className="row-badge green">{formatRp(nw)}</span>
        </div>
        <div className="stats-grid">
          {STAT_META.map((s) => {
            const val = c.stats[s.key];
            return (
              <div key={s.key}>
                <div className="bar-item-top">
                  <span style={{ color: '#cbd5e1' }}>{s.label}</span>
                  <span>{val}%</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${val}%`, background: s.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        {c.diseases.length > 0 && (
          <div style={{ marginTop: 10, fontSize: 11.5, color: '#fb7185', fontWeight: 700 }}>
            Penyakit aktif: {c.diseases.join(', ')}
          </div>
        )}
        {ribbons.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
            {ribbons.slice(0, 4).map((r) => (
              <span key={r.id} className="row-badge amber" style={{ fontSize: 10 }}>
                {r.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="card" style={{ padding: '10px 14px', borderLeft: `3px solid ${adviceBorder}` }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: adviceBorder, textTransform: 'uppercase' }}>
          Penasihat Hidup • {advice.title}
        </div>
        <div style={{ fontSize: 12.2, color: '#d5dce7', marginTop: 3 }}>{advice.message}</div>
      </div>

      <div className="card" style={{ padding: '10px 14px' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: '#8f9bb3', textTransform: 'uppercase' }}>
          Dunia {state.world.currentYear} • Ekonomi {state.world.economyLabel} (Inflasi {(state.world.inflationRate * 100).toFixed(1)}%)
        </div>
        <div style={{ fontSize: 12.5, color: '#d5dce7', marginTop: 3 }}>{state.world.globalHeadline}</div>
      </div>

      <div className="section-title">
        <span>Riwayat Kehidupan</span>
        <span>{state.log.length} catatan</span>
      </div>

      {state.log.map((entry) => (
        <div key={entry.id} className={`log-entry ${entry.category}`}>
          <div className="log-meta">
            <span>Usia {entry.age} thn ({entry.year})</span>
            <span>{entry.category}</span>
          </div>
          <div className="log-title">{entry.title}</div>
          <div className="log-text">{entry.text}</div>
          {entry.deltaSummary && <div className="log-delta">{entry.deltaSummary}</div>}
        </div>
      ))}
    </div>
  );
};
