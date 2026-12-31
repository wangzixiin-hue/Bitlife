import React, { useState } from 'react';
import { ITEMS } from '../data/items';
import { BUSINESS_SECTORS, MARKET_STOCKS } from '../data/world';
import { GameState, ItemCategory } from '../types/game';
import { computeNetWorth, formatRp } from '../engine/utils';

interface Props {
  state: GameState;
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number) => void;
  onTakeLoan: (amount: number) => void;
  onBuyItem: (itemId: string) => void;
  onSellItem: (instanceId: string) => void;
  onBuyStock: (symbol: string, amount: number) => void;
  onSellStock: (symbol: string) => void;
  onStartBusiness: (sector: string, name: string) => void;
  onSellBusiness: (bizId: string) => void;
}

const ITEM_CATS: ItemCategory[] = ['Rumah', 'Apartemen', 'Mobil', 'Motor', 'Kapal', 'Pesawat', 'Mewah'];

export const FinanceAssetsView: React.FC<Props> = (props) => {
  const c = props.state.character;
  const [subTab, setSubTab] = useState<'bank' | 'belanja' | 'investasi' | 'bisnis'>('bank');
  const [itemCat, setItemCat] = useState<ItemCategory>('Rumah');
  const [bizName, setBizName] = useState('');

  const nw = computeNetWorth(c);

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <span>Ringkasan Kekayaan</span>
          <span className="row-badge green">{formatRp(nw)}</span>
        </div>
        <div className="row-sub">
          Tunai: {formatRp(c.cash)} • Bank: {formatRp(c.bankBalance)} • Aset: {c.ownedItems.length} • Utang: {c.loans.length}
        </div>
      </div>

      <div className="tabs-row">
        <button className={`tab-chip ${subTab === 'bank' ? 'active' : ''}`} onClick={() => setSubTab('bank')}>Bank & Pinjaman</button>
        <button className={`tab-chip ${subTab === 'belanja' ? 'active' : ''}`} onClick={() => setSubTab('belanja')}>Belanja ({ITEMS.length})</button>
        <button className={`tab-chip ${subTab === 'investasi' ? 'active' : ''}`} onClick={() => setSubTab('investasi')}>Saham</button>
        <button className={`tab-chip ${subTab === 'bisnis' ? 'active' : ''}`} onClick={() => setSubTab('bisnis')}>Bisnis</button>
      </div>

      {subTab === 'bank' && (
        <div>
          <div className="card">
            <div className="row-title" style={{ marginBottom: 8 }}>Transfer Rekening</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="btn btn-primary btn-sm" onClick={() => props.onDeposit(Math.max(100_000, Math.round(c.cash * 0.5)))}>
                Setor 50% Tunai
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => props.onWithdraw(Math.max(100_000, Math.round(c.bankBalance * 0.25)))}>
                Tarik 25% Bank
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
              <button className="btn btn-blue btn-sm" onClick={() => props.onTakeLoan(50_000_000)}>
                Pinjam Rp50 jt
              </button>
              <button className="btn btn-blue btn-sm" onClick={() => props.onTakeLoan(250_000_000)}>
                Pinjam Rp250 jt
              </button>
            </div>
          </div>

          {c.ownedItems.length > 0 && (
            <div className="list-group">
              <div className="list-group-header">Aset & Properti Dimiliki ({c.ownedItems.length})</div>
              {c.ownedItems.map((it) => (
                <div key={it.instanceId} className="list-row">
                  <div>
                    <div className="row-title">{it.name}</div>
                    <div className="row-sub">{it.category} • Nilai: {formatRp(it.currentValue)} • Kondisi {it.condition}%</div>
                  </div>
                  <button className="btn btn-danger btn-sm" onClick={() => props.onSellItem(it.instanceId)}>Jual</button>
                </div>
              ))}
            </div>
          )}

          {c.loans.length > 0 && (
            <div className="list-group">
              <div className="list-group-header">Pinjaman & Cicilan Aktif</div>
              {c.loans.map((l) => (
                <div key={l.id} className="list-row">
                  <div>
                    <div className="row-title">{l.label}</div>
                    <div className="row-sub">Sisa {formatRp(l.remaining)} • Cicilan {formatRp(l.installmentPerYear)}/thn</div>
                  </div>
                  <span className="row-badge rose">{l.yearsLeft} thn</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {subTab === 'belanja' && (
        <div>
          <div className="tabs-row">
            {ITEM_CATS.map((cat) => (
              <button key={cat} className={`tab-chip ${itemCat === cat ? 'active' : ''}`} onClick={() => setItemCat(cat)}>
                {cat}
              </button>
            ))}
          </div>
          <div className="list-group">
            <div className="list-group-header">Katalog {itemCat}</div>
            {ITEMS.filter((i) => i.category === itemCat).map((item) => (
              <button key={item.id} className="list-row" onClick={() => props.onBuyItem(item.id)}>
                <div>
                  <div className="row-title">{item.name}</div>
                  <div className="row-sub">{item.description} • Rawat {formatRp(item.maintenancePerYear)}/thn</div>
                </div>
                <span className="row-badge amber">{formatRp(item.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {subTab === 'investasi' && (
        <div>
          {c.stocks.length > 0 && (
            <div className="list-group">
              <div className="list-group-header">Portofolio Aktif</div>
              {c.stocks.map((s) => {
                const val = s.shares * s.currentPrice;
                const pnl = ((s.currentPrice - s.avgPrice) / s.avgPrice) * 100;
                return (
                  <div key={s.symbol} className="list-row">
                    <div>
                      <div className="row-title">{s.symbol} — {formatRp(val)}</div>
                      <div className="row-sub">{s.name} • P/L {pnl >= 0 ? '+' : ''}{pnl.toFixed(1)}%</div>
                    </div>
                    <button className="btn btn-danger btn-sm" onClick={() => props.onSellStock(s.symbol)}>Jual</button>
                  </div>
                );
              })}
            </div>
          )}
          <div className="list-group">
            <div className="list-group-header">Pasar Saham & Komoditas</div>
            {MARKET_STOCKS.map((st) => (
              <div key={st.symbol} className="list-row">
                <div>
                  <div className="row-title">{st.symbol} — {st.name}</div>
                  <div className="row-sub">Harga dasar {formatRp(st.basePrice)}</div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => props.onBuyStock(st.symbol, 5_000_000)}>
                  Beli 5 jt
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'bisnis' && (
        <div>
          {c.businesses.length > 0 && (
            <div className="list-group">
              <div className="list-group-header">Bisnis Berjalan</div>
              {c.businesses.map((b) => (
                <div key={b.id} className="list-row">
                  <div>
                    <div className="row-title">{b.name}</div>
                    <div className="row-sub">{b.sector} • Laba {formatRp(b.revenuePerYear - b.expensesPerYear)}/thn</div>
                  </div>
                  <button className="btn btn-danger btn-sm" onClick={() => props.onSellBusiness(b.id)}>Jual</button>
                </div>
              ))}
            </div>
          )}
          <div className="card">
            <input
              className="input"
              placeholder="Nama usaha barumu (opsional)"
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
            />
          </div>
          <div className="list-group">
            <div className="list-group-header">Dirikan Bisnis Baru</div>
            {BUSINESS_SECTORS.map((sec) => (
              <button key={sec.name} className="list-row" onClick={() => props.onStartBusiness(sec.name, bizName)}>
                <div>
                  <div className="row-title">{sec.name}</div>
                  <div className="row-sub">Estimasi margin {Math.round(sec.baseMargin * 100)}%</div>
                </div>
                <span className="row-badge green">Modal {formatRp(sec.minCapital)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
