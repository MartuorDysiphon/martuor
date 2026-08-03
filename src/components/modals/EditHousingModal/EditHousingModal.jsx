import React, { useState, useEffect } from 'react';
import { Pencil, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './EditHousingModal.module.css';

export default function EditHousingModal() {
  const { openId, payload, closeModal } = useModal();
  const { data, updateHousing } = useAppData();
  const isOpen = openId === 'editHousing';
  const h = data.housing.find(x => x.id === payload);
  const [form, setForm] = useState(null);

  useEffect(() => { 
    if (h) setForm({ type: h.type, location: h.location, price: h.price, currency: h.currency, status: h.status, description: h.description || '' }); 
  }, [h, isOpen]); // Fixed: added h as dependency

  if (!h || !form) return null;

  const submit = (e) => {
    e.preventDefault();
    updateHousing(h.id, { ...form, price: parseFloat(form.price) });
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Pencil />} title="Edit property">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Property type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>Apartment</option><option>House</option><option>Studio</option><option>Room</option><option>Villa</option>
          </select>
        </div>
        <div className="formGroup"><label>Location</label><input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required /></div>
        <div className="formRow">
          <div className="formGroup"><label>Price</label><input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
          <div className="formGroup"><label>Currency</label>
            <select value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}>
              <option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option>
            </select>
          </div>
        </div>
        <div className="formGroup"><label>Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="current">Current</option><option value="saved">Saved</option>
          </select>
        </div>
        <div className="formGroup"><label>Description</label><textarea rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Save changes</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}