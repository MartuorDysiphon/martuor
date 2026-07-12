import React, { useState } from 'react';
import { Home, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './ListHousingModal.module.css';

const EMPTY = { type: 'Apartment', location: '', price: '', currency: 'ZAR', beds: 2, baths: 1, desc: '' };

export default function ListHousingModal() {
  const { openId, closeModal } = useModal();
  const { listHousing } = useAppData();
  const isOpen = openId === 'listHousing';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (listHousing({ type: form.type, location: form.location, price: parseFloat(form.price), currency: form.currency, beds: parseInt(form.beds) || 1, baths: parseInt(form.baths) || 1, description: form.desc })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Home />} title="List property">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Property type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>Apartment</option><option>House</option><option>Studio</option><option>Room</option><option>Villa</option>
          </select>
        </div>
        <div className="formGroup"><label>Location</label><input type="text" placeholder="City, suburb" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required /></div>
        <div className="formRow">
          <div className="formGroup"><label>Price (per month)</label><input type="number" placeholder="0.00" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
          <div className="formGroup"><label>Currency</label>
            <select value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}>
              <option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option>
            </select>
          </div>
        </div>
        <div className="formRow">
          <div className="formGroup"><label>Bedrooms</label><input type="number" value={form.beds} onChange={e => setForm({ ...form, beds: e.target.value })} /></div>
          <div className="formGroup"><label>Bathrooms</label><input type="number" value={form.baths} onChange={e => setForm({ ...form, baths: e.target.value })} /></div>
        </div>
        <div className="formGroup"><label>Description</label><textarea rows="3" placeholder="Describe your property..." value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> List property</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
