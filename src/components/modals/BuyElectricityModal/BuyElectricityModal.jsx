import React, { useState } from 'react';
import { Zap, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './BuyElectricityModal.module.css';

const EMPTY = { provider: 'Eskom Prepaid', meter: '', amount: '' };

export default function BuyElectricityModal() {
  const { openId, closeModal } = useModal();
  const { buyElectricity } = useAppData();
  const isOpen = openId === 'buyElectricity';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (buyElectricity({ provider: form.provider, meter: form.meter, amount: parseFloat(form.amount) })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Zap />} title="Buy electricity">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Provider</label>
          <select value={form.provider} onChange={e => setForm({ ...form, provider: e.target.value })}>
            <option>Eskom Prepaid</option><option>City Power (Joburg)</option><option>City of Cape Town</option><option>Ethekwini (Durban)</option><option>Tshwane</option>
          </select>
        </div>
        <div className="formGroup"><label>Meter number</label><input type="text" placeholder="e.g. 04123456789" value={form.meter} onChange={e => setForm({ ...form, meter: e.target.value })} required /></div>
        <div className="formGroup"><label>Amount (ZAR)</label><input type="number" placeholder="200" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Buy token</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
