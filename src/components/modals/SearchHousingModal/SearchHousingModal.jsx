import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './SearchHousingModal.module.css';

const EMPTY = { location: '', min: '', max: '', type: 'Any' };

export default function SearchHousingModal() {
  const { openId, closeModal } = useModal();
  const { searchHousing } = useAppData();
  const isOpen = openId === 'searchHousing';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (!form.location) return;
    searchHousing(form);
    setForm(EMPTY);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Search />} title="Search housing">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Location</label><input type="text" placeholder="City, suburb" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required /></div>
        <div className="formRow">
          <div className="formGroup"><label>Min price</label><input type="number" placeholder="0" value={form.min} onChange={e => setForm({ ...form, min: e.target.value })} /></div>
          <div className="formGroup"><label>Max price</label><input type="number" placeholder="50000" value={form.max} onChange={e => setForm({ ...form, max: e.target.value })} /></div>
        </div>
        <div className="formGroup"><label>Property type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>Any</option><option>Apartment</option><option>House</option><option>Studio</option><option>Room</option>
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
