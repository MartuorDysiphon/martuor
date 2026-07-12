import React, { useState } from 'react';
import { FilePlus, Upload } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './AddDocumentModal.module.css';

const DOC_TYPES = ['Passport', 'South African ID', 'Visa', 'Academic certificate', 'Employment letter', 'Driving licence'];

const EMPTY = { type: DOC_TYPES[0], title: '', ref: '', expiry: '' };

export default function AddDocumentModal() {
  const { openId, closeModal } = useModal();
  const { addDocument } = useAppData();
  const isOpen = openId === 'addDocument';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (!form.title) return;
    addDocument({ ...form, ref: form.ref || 'No reference' });
    setForm(EMPTY);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<FilePlus />} title="Add document">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Document type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="formGroup"><label>Document title</label><input type="text" placeholder="e.g. SA Passport" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="formGroup"><label>Reference number</label><input type="text" placeholder="e.g. AB123456" value={form.ref} onChange={e => setForm({ ...form, ref: e.target.value })} /></div>
        <div className="formGroup"><label>Expiry date</label><input type="date" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Upload /> Upload</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
