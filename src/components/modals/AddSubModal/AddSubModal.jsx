import React, { useState } from 'react';
import { CalendarSync, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './AddSubModal.module.css';

const EMPTY = { name: '', cost: '', cycle: 'Monthly' };

export default function AddSubModal() {
  const { openId, closeModal } = useModal();
  const { addSub } = useAppData();
  const isOpen = openId === 'addSub';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    addSub({ name: form.name, cost: parseFloat(form.cost), cycle: form.cycle });
    setForm(EMPTY);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<CalendarSync />} title="Add a subscription">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Service name</label><input type="text" placeholder="e.g. Netflix, DStv, Spotify" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
        <div className="formRow">
          <div className="formGroup"><label>Monthly cost (ZAR)</label><input type="number" placeholder="199" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} required /></div>
          <div className="formGroup"><label>Billing cycle</label>
            <select value={form.cycle} onChange={e => setForm({ ...form, cycle: e.target.value })}>
              <option>Monthly</option><option>Annual</option>
            </select>
          </div>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Add subscription</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
