import React, { useState, useEffect } from 'react';
import { Pencil, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './EditDocumentModal.module.css';

const DOC_TYPES = ['Passport', 'South African ID', 'Visa', 'Academic certificate', 'Employment letter', 'Driving licence'];

export default function EditDocumentModal() {
  const { openId, payload, closeModal } = useModal();
  const { data, updateDocument } = useAppData();
  const isOpen = openId === 'editDocument';
  const doc = data.documents.find(d => d.id === payload);
  const [form, setForm] = useState(null);

  useEffect(() => { 
    if (doc) setForm({ type: doc.type, title: doc.title, ref: doc.ref || '', status: doc.status }); 
  }, [doc, isOpen]); // Fixed: added doc as dependency

  if (!doc || !form) return null;

  const submit = (e) => {
    e.preventDefault();
    updateDocument(doc.id, { ...form, ref: form.ref || 'No reference' });
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Pencil />} title="Edit document">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Document type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="formGroup"><label>Document title</label><input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="formGroup"><label>Reference number</label><input type="text" value={form.ref} onChange={e => setForm({ ...form, ref: e.target.value })} /></div>
        <div className="formGroup"><label>Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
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