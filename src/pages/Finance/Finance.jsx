import React, { useState, useRef, useLayoutEffect, useEffect, useMemo } from 'react';
import {
  Plus, CreditCard, Repeat, ArrowLeftRight, Zap, Smartphone, Ticket, Receipt, CalendarSync,
  PlusCircle, Search, Inbox, Plane, Briefcase, Home, Gift, Wallet, Landmark, Trash2
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import { FX_RATES } from '../../data/constants.js';
// TX_ICONS
// import { Icon } from '../../data/iconMap.jsx';
import BankCard from '../../components/BankCard/BankCard.jsx';
import styles from './Finance.module.css';

const TX_ICON_CMP = { flight: Plane, work: Briefcase, housing: Home, reward: Gift, transfer: Repeat, funds: Wallet, bank: Landmark, airtime: Smartphone, electricity: Zap, voucher: Ticket, bill: Receipt };

export default function Finance() {
  const { data, showToast, previewFx, exchangeCurrency, toggleSub, deleteSub, currentCardIndex, setCurrentCardIndex } = useAppData();
  const { openModal } = useModal();

  const trackRef = useRef(null);
  const subsAnchorRef = useRef(null);

  const [fxFrom, setFxFrom] = useState('ZAR');
  const [fxTo, setFxTo] = useState('USD');
  const [fxAmount, setFxAmount] = useState('');

  const [txFilter, setTxFilter] = useState('all');
  const [txSearch, setTxSearch] = useState('');

  const slide = () => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector('[data-bankcard]');
    if (!firstCard) { track.style.transform = 'translateX(0)'; return; }
    const trackStyles = getComputedStyle(track);
    const gap = parseFloat(trackStyles.columnGap || trackStyles.gap) || 18;
    const cardWidth = firstCard.getBoundingClientRect().width;
    const offset = currentCardIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
  };

  useLayoutEffect(() => { slide(); });
  useEffect(() => {
    const onResize = () => slide();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCardIndex, data.cards.length]);

  const selectCard = (id) => {
    const index = data.cards.findIndex(c => c.id === id);
    if (index !== -1) {
      setCurrentCardIndex(index);
      const c = data.cards[index];
      showToast(`${c.currency} ${c.balance.toLocaleString()} on this card`, 'info');
    }
  };

  const fxPreview = useMemo(() => {
    const amt = parseFloat(fxAmount);
    const converted = previewFx(fxFrom, fxTo, amt);
    if (converted === null) return '—';
    return `${converted.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${fxTo}`;
  }, [fxFrom, fxTo, fxAmount, previewFx]);

  const swapFx = () => { setFxFrom(fxTo); setFxTo(fxFrom); };

  const doExchange = () => {
    const amount = parseFloat(fxAmount);
    if (exchangeCurrency(fxFrom, fxTo, amount)) setFxAmount('');
  };

  const navToSubs = () => subsAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const filteredTx = useMemo(() => {
    let list = data.transactions.slice().reverse();
    if (txSearch) list = list.filter(t => t.description.toLowerCase().includes(txSearch.toLowerCase()) || (t.category || '').toLowerCase().includes(txSearch.toLowerCase()));
    if (txFilter === 'income') list = list.filter(t => t.amount > 0);
    if (txFilter === 'expense') list = list.filter(t => t.amount < 0);
    return list;
  }, [data.transactions, txSearch, txFilter]);

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Financial system</h1><p>Every account, one platform. No more app-hopping.</p></div>
        <div className="pageActions">
          <button className="btn btnPrimary btnSm" onClick={() => openModal('addFunds')}><Plus /> Add funds</button>
          <button className="btn btnOutline btnSm" onClick={() => openModal('addAccount')}><CreditCard /> Add account</button>
        </div>
      </div>

      <div className="sectionLabel"><CreditCard /> Your cards</div>
      <div className={styles.carouselWrap}>
        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack} ref={trackRef}>
            {data.cards.map(card => (
              <div key={card.id} data-bankcard>
                <BankCard card={card} onClick={() => selectCard(card.id)} />
              </div>
            ))}
            <div className={styles.addCardTile} onClick={() => openModal('addAccount')}>
              <PlusCircle /><span>Add account</span>
            </div>
          </div>
        </div>
        <div className={styles.dots}>
          {data.cards.map((_, i) => (
            <div key={i} className={`${styles.dot} ${i === currentCardIndex ? styles.dotActive : ''}`} onClick={() => setCurrentCardIndex(Math.max(0, Math.min(i, data.cards.length - 1)))} />
          ))}
        </div>
      </div>

      <div className={styles.summaryGrid}>
        <div className="statCard"><div className="label">Total balance</div><div className="value">R{data.balance.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div></div>
        <div className="statCard"><div className="label">Available balance</div><div className="value">R{(data.balance.total * 0.85).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div></div>
        <div className="statCard"><div className="label">Linked accounts</div><div className="value">{data.cards.length}</div></div>
      </div>

      <div className="sectionLabel"><Repeat /> Foreign exchange</div>
      <div className={styles.fxWidget}>
        <div className={styles.fxRow}>
          <div className="formGroup" style={{ marginBottom: 0 }}>
            <label>You send</label>
            <select value={fxFrom} onChange={e => setFxFrom(e.target.value)}>
              {Object.keys(FX_RATES).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className={styles.fxSwap} onClick={swapFx} title="Swap"><ArrowLeftRight /></div>
          <div className="formGroup" style={{ marginBottom: 0 }}>
            <label>They receive</label>
            <select value={fxTo} onChange={e => setFxTo(e.target.value)}>
              {Object.keys(FX_RATES).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="formGroup"><label>Amount</label><input type="number" step="0.01" placeholder="0.00" value={fxAmount} onChange={e => setFxAmount(e.target.value)} /></div>
        <div className={styles.fxResult}><span>Estimated conversion</span><strong>{fxPreview}</strong></div>
        <div className="formActions" style={{ marginTop: 14 }}>
          <button className="btn btnPrimary" onClick={doExchange}><Repeat /> Convert &amp; exchange</button>
        </div>
      </div>

      <div className="sectionLabel"><Zap /> Quick pay</div>
      <div className={styles.quickpayGrid}>
        <div className={styles.quickpayTile} onClick={() => openModal('buyAirtime')}><div className={styles.qpIcon}><Smartphone /></div><div className={styles.qpLabel}>Airtime &amp; data</div></div>
        <div className={styles.quickpayTile} onClick={() => openModal('buyElectricity')}><div className={styles.qpIcon}><Zap /></div><div className={styles.qpLabel}>Electricity</div></div>
        <div className={styles.quickpayTile} onClick={() => openModal('buyVoucher')}><div className={styles.qpIcon}><Ticket /></div><div className={styles.qpLabel}>Vouchers</div></div>
        <div className={styles.quickpayTile} onClick={() => openModal('payAccount')}><div className={styles.qpIcon}><Receipt /></div><div className={styles.qpLabel}>Pay accounts</div></div>
        <div className={styles.quickpayTile} onClick={navToSubs}><div className={styles.qpIcon}><CalendarSync /></div><div className={styles.qpLabel}>Subscriptions</div></div>
      </div>

      <div className="sectionLabel" ref={subsAnchorRef}><CalendarSync /> Manage subscriptions</div>
      <div className="tableContainer" style={{ marginBottom: 30 }}>
        <div className="tableHeader">
          <h3>Recurring payments</h3>
          <button className="btn btnOutline btnSm" onClick={() => openModal('addSub')}><Plus /> Add subscription</button>
        </div>
        <div style={{ padding: '6px 22px' }}>
          {data.subscriptions.length === 0 ? (
            <div className="emptyState"><CalendarSync /><h3>No subscriptions tracked</h3></div>
          ) : (
            data.subscriptions.map(s => (
              <div className={styles.subRow} key={s.id}>
                <div className={styles.subIcon}><Repeat /></div>
                <div className={styles.subInfo}><div className={styles.subName}>{s.name}</div><div className={styles.subCat}>{s.category} · Next debit {s.next}</div></div>
                <div className={styles.subCost}>R{s.cost.toLocaleString()}<small>{s.cycle}</small></div>
                <div className={`${styles.toggle} ${s.status === 'active' ? styles.toggleOn : ''}`} onClick={() => toggleSub(s.id)} title="Toggle active" />
                <button className="btn btnDanger btnXs" onClick={() => { if (window.confirm('Cancel this subscription?')) deleteSub(s.id); }}><Trash2 /></button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="sectionLabel"><Repeat /> Transaction history</div>
      <div className="tableContainer">
        <div className="tableHeader">
          <h3>All transactions</h3>
          <div className="tableActions">
            <div className="searchBox"><Search /><input type="text" placeholder="Search transactions" value={txSearch} onChange={e => setTxSearch(e.target.value)} /></div>
            <button className="btn btnOutline btnSm" onClick={() => setTxFilter('all')}>All</button>
            <button className="btn btnOutline btnSm" onClick={() => setTxFilter('income')}>In</button>
            <button className="btn btnOutline btnSm" onClick={() => setTxFilter('expense')}>Out</button>
          </div>
        </div>
        <div className="tableScroll">
          <table>
            <thead><tr><th>Transaction</th><th>Date</th><th>Category</th><th>Status</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
            <tbody>
              {filteredTx.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 36, color: 'var(--g500)' }}><Inbox style={{ width: 26, height: 26, display: 'block', margin: '0 auto 8px', opacity: .4 }} />No transactions found</td></tr>
              ) : filteredTx.map(t => {
                const isPositive = t.amount > 0;
                const TxIcon = TX_ICON_CMP[t.type] || Repeat;
                return (
                  <tr key={t.id}>
                    <td><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><div className="txIcon"><TxIcon /></div><div><div className="txName">{t.description}</div><div className="txSub">{t.category || 'General'}</div></div></div></td>
                    <td>{t.date}</td>
                    <td><span className="badge">{t.category || 'General'}</span></td>
                    <td><span className={`statusChip ${['completed', 'received', 'active'].includes(t.status) ? 'statusChipOn' : ''}`}>{t.status}</span></td>
                    <td style={{ textAlign: 'right' }}><span className={isPositive ? 'amountPos' : 'amountNeg'}>{isPositive ? '+' : '-'}R{Math.abs(t.amount).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
