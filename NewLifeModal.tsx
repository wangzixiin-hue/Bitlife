import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COUNTRIES, FAMILY_BACKGROUNDS, INNATE_TALENTS } from '../data/world';
import { CustomBirthInput, FamilyBackgroundId, Gender } from '../types/game';

interface Props {
  onStart: (input: CustomBirthInput) => void;
  onCancel?: () => void;
}

export const NewLifeModal: React.FC<Props> = ({ onStart, onCancel }) => {
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<Gender>('Laki-laki');
  const [country, setCountry] = useState(COUNTRIES[0].name);
  const [city, setCity] = useState(COUNTRIES[0].cities[0]);
  const [backgroundId, setBackgroundId] = useState<FamilyBackgroundId>('menengah');
  const [talent, setTalent] = useState(INNATE_TALENTS[0]);

  const currentCountry = COUNTRIES.find((c) => c.name === country) ?? COUNTRIES[0];

  return (
    <div className="modal-backdrop">
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Mulai Kehidupan Baru</h2>
        <p style={{ fontSize: 12.5, color: '#8f9bb3', marginBottom: 14 }}>
          Buat karakter secara manual atau biarkan takdir memilih secara acak.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <label style={{ fontSize: 12, fontWeight: 700 }}>
            Nama Lengkap (kosongkan untuk acak)
            <input
              className="input"
              placeholder="Contoh: Raka Pratama"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Jenis Kelamin
              <select className="select" value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </label>
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Bakat Bawaan
              <select className="select" value={talent} onChange={(e) => setTalent(e.target.value)}>
                {INNATE_TALENTS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Negara Kelahiran
              <select
                className="select"
                value={country}
                onChange={(e) => {
                  const next = COUNTRIES.find((c) => c.name === e.target.value) ?? COUNTRIES[0];
                  setCountry(next.name);
                  setCity(next.cities[0]);
                }}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </label>
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Kota Kelahiran
              <select className="select" value={city} onChange={(e) => setCity(e.target.value)}>
                {currentCountry.cities.map((ct) => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
              </select>
            </label>
          </div>

          <label style={{ fontSize: 12, fontWeight: 700 }}>
            Latar Belakang Keluarga
            <select
              className="select"
              value={backgroundId}
              onChange={(e) => setBackgroundId(e.target.value as FamilyBackgroundId)}
            >
              {FAMILY_BACKGROUNDS.map((bg) => (
                <option key={bg.id} value={bg.id}>{bg.label} — {bg.socialStatus}</option>
              ))}
            </select>
          </label>
          <div style={{ fontSize: 11.5, color: '#8f9bb3', background: '#181d29', padding: 9, borderRadius: 10 }}>
            {FAMILY_BACKGROUNDS.find((b) => b.id === backgroundId)?.description}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
          <button className="btn btn-secondary" onClick={() => onStart({})}>
            Acak Penuh
          </button>
          <button
            className="btn btn-primary"
            onClick={() => onStart({ fullName, gender, country, city, backgroundId, talent })}
          >
            Lahir Sekarang
          </button>
        </div>
        {onCancel && (
          <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }} onClick={onCancel}>
            Batal
          </button>
        )}
      </motion.div>
    </div>
  );
};
