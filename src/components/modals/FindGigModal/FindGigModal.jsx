import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './FindGigModal.module.css';

const EMPTY = { search: '', location: '', budget: 'Any' };

export default function FindGigModal() {
  const { openId, closeModal } = useModal();
  const { findGig } = useAppData();
  const isOpen = openId === 'findGig';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (!form.search) return;
    findGig(form);
    setForm(EMPTY);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Search />} title="Find a gig">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>What are you looking for?</label><input type="text" placeholder="e.g. Design, cleaning, tutoring" value={form.search} onChange={e => setForm({ ...form, search: e.target.value })} required /></div>
        <div className="formGroup"><label>Location</label><input type="text" placeholder="City or remote" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
        <div className="formGroup"><label>Budget range</label>
          <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
            <option>Any</option><option>R0 - R1,000</option><option>R1,000 - R5,000</option><option>R5,000 - R10,000</option><option>R10,000+</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Search /> Search</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
