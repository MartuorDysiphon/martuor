import React, { useState, useEffect } from 'react';
import { Pencil, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './EditWorkModal.module.css';

export default function EditWorkModal() {
  const { openId, payload, closeModal } = useModal();
  const { data, updateWork } = useAppData();
  const isOpen = openId === 'editWork';
  const w = data.work.find(x => x.id === payload);
  const [form, setForm] = useState(null);

  useEffect(() => { 
    if (w) setForm({ title: w.title, company: w.company || '', rate: w.rate || '', location: w.location || '', status: w.status }); 
  }, [w, isOpen]); // Fixed: added w as dependency

  if (!w || !form) return null;

  const submit = (e) => {
    e.preventDefault();
    updateWork(w.id, form);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Pencil />} title="Edit job">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Job title</label><input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="formGroup"><label>Company</label><input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></div>
        <div className="formGroup"><label>Rate</label><input type="text" value={form.rate} onChange={e => setForm({ ...form, rate: e.target.value })} /></div>
        <div className="formGroup"><label>Location</label><input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
        <div className="formGroup"><label>Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="active">Active</option><option value="open">Open</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Save changes</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}