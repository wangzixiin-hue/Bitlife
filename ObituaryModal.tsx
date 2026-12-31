import React from 'react';
import { motion } from 'framer-motion';
import { Obituary } from '../types/game';
import { formatRp } from '../engine/utils';

interface Props {
  obituary: Obituary;
  onContinueHeir: (heirId?: string) => void;
  onNewLife: () => void;
}

export const ObituaryModal: React.FC<Props> = ({ obituary, onContinueHeir, onNewLife }) => {
  return (
    <div className="modal-backdrop">
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#fb7185', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Obituary • Generasi {obituary.generation}
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>{obituary.name}</h2>
          <div style={{ fontSize: 12.5, color: '#8f9bb3' }}>
            {obituary.birthYear} – {obituary.deathYear} ({obituary.ageAtDeath} tahun)
          </div>
          <p style={{ fontSize: 12.5, fontStyle: 'italic', color: '#d5dce7', marginTop: 8 }}>
            "{obituary.epitaph}"
          </p>
        </div>

        <div className="list-group">
          <div className="list-row"><span className="row-sub">Penyebab Wafat</span><strong>{obituary.causeOfDeath}</strong></div>
          <div className="list-row"><span className="row-sub">Karier Tertinggi</span><strong>{obituary.highestCareer}</strong></div>
          <div className="list-row"><span className="row-sub">Total Kekayaan</span><strong style={{ color: '#34d399' }}>{formatRp(obituary.netWorth)}</strong></div>
          <div className="list-row"><span className="row-sub">Warisan Bersih</span><strong>{formatRp(obituary.inheritanceAmount)}</strong></div>
          <div className="list-row"><span className="row-sub">Jumlah Anak</span><strong>{obituary.childrenCount}</strong></div>
          <div className="list-row"><span className="row-sub">Prestasi Terbuka</span><strong>{obituary.achievementsUnlocked}</strong></div>
        </div>

        {obituary.heirs.length > 0 && (
          <div style={{ marginBottom: 10 }}>
            <div className="section-title" style={{ marginTop: 4 }}>Pilih Ahli Waris (Dynasty Mode)</div>
            {obituary.heirs.slice(0, 4).map((h) => (
              <button
                key={h.id}
                className="btn btn-blue btn-block"
                style={{ marginBottom: 6 }}
                onClick={() => onContinueHeir(h.id)}
              >
                Lanjutkan sebagai {h.name} ({h.relation}, {h.age} thn)
              </button>
            ))}
          </div>
        )}

        <button className="btn btn-primary btn-block" onClick={onNewLife}>
          Mulai Kehidupan Baru
        </button>
      </motion.div>
    </div>
  );
};
