import React, { useState } from 'react';
import { Building2, Search } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './BookAccommodationModal.module.css';

const EMPTY = { destination: '', checkin: '', checkout: '', guests: '2 guests' };

export default function BookAccommodationModal() {
  const { openId, closeModal } = useModal();
  const { bookAccommodation } = useAppData();
  const isOpen = openId === 'bookAccommodation';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (bookAccommodation(form)) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Building2 />} title="Book accommodation">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Destination</label><input type="text" placeholder="City or property name" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} required /></div>
        <div className="formRow">
          <div className="formGroup"><label>Check-in</label><input type="date" value={form.checkin} onChange={e => setForm({ ...form, checkin: e.target.value })} required /></div>
          <div className="formGroup"><label>Check-out</label><input type="date" value={form.checkout} onChange={e => setForm({ ...form, checkout: e.target.value })} required /></div>
        </div>
        <div className="formGroup"><label>Guests</label>
          <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}>
            <option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option>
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
