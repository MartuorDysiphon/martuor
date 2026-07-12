import React, { useState } from 'react';
import { Receipt, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './PayAccountModal.module.css';

const EMPTY = { biller: 'DStv', ref: '', amount: '' };

export default function PayAccountModal() {
  const { openId, closeModal } = useModal();
  const { payAccount } = useAppData();
  const isOpen = openId === 'payAccount';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (payAccount({ biller: form.biller, ref: form.ref, amount: parseFloat(form.amount) })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Receipt />} title="Pay an account">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Biller</label>
          <select value={form.biller} onChange={e => setForm({ ...form, biller: e.target.value })}>
            <option>DStv</option><option>Municipal account</option><option>Traffic fines (AARTO)</option><option>Telkom account</option><option>School / university fees</option><option>Medical aid</option>
          </select>
        </div>
        <div className="formGroup"><label>Account / reference number</label><input type="text" placeholder="e.g. 123456789" value={form.ref} onChange={e => setForm({ ...form, ref: e.target.value })} required /></div>
        <div className="formGroup"><label>Amount (ZAR)</label><input type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Pay now</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
