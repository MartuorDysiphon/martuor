import React, { useState } from 'react';
import { Plane, Search } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './BookFlightModal.module.css';

const EMPTY = { from: '', to: '', depart: '', ret: '', passengers: '2 adults' };

export default function BookFlightModal() {
  const { openId, closeModal } = useModal();
  const { bookFlight } = useAppData();
  const isOpen = openId === 'bookFlight';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (bookFlight({ from: form.from, to: form.to, date: form.depart })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Plane />} title="Book a flight">
      <form onSubmit={submit} className={styles.body}>
        <div className="formRow">
          <div className="formGroup"><label>From</label><input type="text" placeholder="e.g. Cape Town (CPT)" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} required /></div>
          <div className="formGroup"><label>To</label><input type="text" placeholder="e.g. Johannesburg (JNB)" value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} required /></div>
        </div>
        <div className="formRow">
          <div className="formGroup"><label>Departure</label><input type="date" value={form.depart} onChange={e => setForm({ ...form, depart: e.target.value })} required /></div>
          <div className="formGroup"><label>Return (optional)</label><input type="date" value={form.ret} onChange={e => setForm({ ...form, ret: e.target.value })} /></div>
        </div>
        <div className="formGroup"><label>Passengers</label>
          <select value={form.passengers} onChange={e => setForm({ ...form, passengers: e.target.value })}>
            <option>1 adult</option><option>2 adults</option><option>2 adults + 1 child</option><option>3 adults</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Search /> Search &amp; book</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
