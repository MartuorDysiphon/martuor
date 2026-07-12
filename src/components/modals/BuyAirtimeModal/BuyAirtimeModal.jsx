import React, { useState } from 'react';
import { Smartphone, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './BuyAirtimeModal.module.css';

const EMPTY = { network: 'Vodacom', type: 'Airtime', number: '', amount: 'R50' };

export default function BuyAirtimeModal() {
  const { openId, closeModal } = useModal();
  const { buyAirtime } = useAppData();
  const isOpen = openId === 'buyAirtime';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount.replace('R', ''));
    if (buyAirtime({ network: form.network, type: form.type, number: form.number, amount })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Smartphone />} title="Buy airtime & data">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Network</label>
          <select value={form.network} onChange={e => setForm({ ...form, network: e.target.value })}>
            <option>Vodacom</option><option>MTN</option><option>Cell C</option><option>Telkom</option><option>Rain</option>
          </select>
        </div>
        <div className="formGroup"><label>Type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>Airtime</option><option>Data bundle</option>
          </select>
        </div>
        <div className="formGroup"><label>Cellphone number</label><input type="tel" placeholder="082 123 4567" value={form.number} onChange={e => setForm({ ...form, number: e.target.value })} required /></div>
        <div className="formGroup"><label>Amount (ZAR)</label>
          <select value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}>
            <option>R10</option><option>R20</option><option>R50</option><option>R100</option><option>R200</option><option>R500</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Buy now</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
