import React from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { Character } from '../types/game';
import { formatRp, getAgeStageLabel } from '../engine/utils';

interface Props {
  character: Character;
  onSave: () => void;
  onNewLife: () => void;
}

export const TopHeader: React.FC<Props> = ({ character, onSave, onNewLife }) => {
  const initials = character.fullName
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const subtitle = character.inPrison
    ? `Tahanan (${character.prisonYearsLeft} thn tersisa)`
    : character.career
    ? character.career.title
    : character.education
    ? `Pelajar ${character.education.level}`
    : character.retired
    ? 'Pensiunan'
    : getAgeStageLabel(character.age);

  return (
    <header className="top-header">
      <div className="header-profile">
        <div className="profile-left">
          <div
            className="avatar-circle"
            style={{
              background:
                character.gender === 'Laki-laki'
                  ? 'linear-gradient(135deg, #2563eb, #0ea5e9)'
                  : 'linear-gradient(135deg, #db2777, #a855f7)',
            }}
          >
            {initials}
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="char-name">
              {character.fullName}{' '}
              <span style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700 }}>
                Gen {character.generation}
              </span>
            </div>
            <div className="char-sub">
              {subtitle} • {character.city}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="icon-btn" onClick={onSave} title="Simpan Game">
            <Save size={16} />
          </button>
          <button className="icon-btn" onClick={onNewLife} title="Kehidupan Baru">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="pill-row">
        <div className="stat-pill">
          <div className="stat-pill-label">Tunai</div>
          <div className="stat-pill-value green">{formatRp(character.cash)}</div>
        </div>
        <div className="stat-pill">
          <div className="stat-pill-label">Bank</div>
          <div className="stat-pill-value blue">{formatRp(character.bankBalance)}</div>
        </div>
        <div className="stat-pill">
          <div className="stat-pill-label">Usia</div>
          <div className="stat-pill-value purple">{character.age} thn</div>
        </div>
      </div>
    </header>
  );
};
