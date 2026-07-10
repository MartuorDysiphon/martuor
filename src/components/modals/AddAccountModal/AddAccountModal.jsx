import React, { useState } from 'react';
import { CreditCard, Link } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import { BANKS } from '../../../data/constants.js';
import styles from './AddAccountModal.module.css';

const EMPTY = { nickname: '', type: 'Cheque', last4: '', balance: '' };

export default function AddAccountModal() {
  const { openId, closeModal } = useModal();
  const { addAccount, selectedBank, setSelectedBank } = useAppData();
  const isOpen = openId === 'addAccount';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    addAccount({ nickname: form.nickname, type: form.type, last4: form.last4.padStart(4, '0').slice(-4), balance: parseFloat(form.balance) || 0 });
    setForm(EMPTY);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<CreditCard />} title="Add a bank account">
      <p style={{ fontSize: '.8rem', color: 'var(--g500)', marginBottom: 16 }}>Link another account and watch it right here — no need to jump between banking apps.</p>
      <div className={styles.bankGrid}>
        {Object.entries(BANKS).map(([id, b]) => (
          <div key={id} className={`${styles.bankPick} ${selectedBank === id ? styles.selected : ''}`} onClick={() => setSelectedBank(id)}>
            <div className={styles.swatch} style={{ background: b.gradient }}>{b.short}</div>
            <div className={styles.bankName}>{b.name}</div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} style={{ marginTop: 16 }}>
        <div className="formRow">
          <div className="formGroup"><label>Account nickname</label><input type="text" placeholder="e.g. Everyday account" value={form.nickname} onChange={e => setForm({ ...form, nickname: e.target.value })} required /></div>
          <div className="formGroup"><label>Card type</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              <option>Cheque</option><option>Savings</option><option>Credit</option>
            </select>
          </div>
        </div>
        <div className="formRow">
          <div className="formGroup"><label>Last 4 digits</label><input type="text" maxLength={4} placeholder="4589" value={form.last4} onChange={e => setForm({ ...form, last4: e.target.value })} required /></div>
          <div className="formGroup"><label>Opening balance (ZAR)</label><input type="number" placeholder="0.00" value={form.balance} onChange={e => setForm({ ...form, balance: e.target.value })} required /></div>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Link /> Link account</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
