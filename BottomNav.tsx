import React from 'react';
import { Briefcase, Heart, LayoutGrid, Plus, Wallet } from 'lucide-react';

export type NavTab = 'dashboard' | 'career' | 'finance' | 'relationships' | 'activities';

interface Props {
  active: NavTab;
  onSelect: (tab: NavTab) => void;
  onAgeUp: () => void;
  disabledAge: boolean;
}

export const BottomNav: React.FC<Props> = ({ active, onSelect, onAgeUp, disabledAge }) => {
  return (
    <nav className="bottom-nav">
      <button
        className={`nav-btn ${active === 'career' ? 'active' : ''}`}
        onClick={() => onSelect('career')}
      >
        <Briefcase size={20} />
        <span>Karier</span>
      </button>
      <button
        className={`nav-btn ${active === 'finance' ? 'active' : ''}`}
        onClick={() => onSelect('finance')}
      >
        <Wallet size={20} />
        <span>Aset</span>
      </button>
      <div className="age-fab-wrap">
        <button className="age-fab" onClick={onAgeUp} disabled={disabledAge} title="Lanjutkan Usia">
          <Plus size={22} strokeWidth={3} />
          <span>Usia</span>
        </button>
      </div>
      <button
        className={`nav-btn ${active === 'relationships' ? 'active' : ''}`}
        onClick={() => onSelect('relationships')}
      >
        <Heart size={20} />
        <span>Sosial</span>
      </button>
      <button
        className={`nav-btn ${active === 'activities' ? 'active' : ''}`}
        onClick={() => onSelect(active === 'activities' ? 'dashboard' : 'activities')}
      >
        <LayoutGrid size={20} />
        <span>{active === 'activities' ? 'Beranda' : 'Aktivitas'}</span>
      </button>
    </nav>
  );
};
