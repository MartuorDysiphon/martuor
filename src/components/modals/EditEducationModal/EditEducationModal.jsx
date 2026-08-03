import React, { useState, useEffect } from 'react';
import { Pencil, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './EditEducationModal.module.css';

export default function EditEducationModal() {
  const { openId, payload, closeModal } = useModal();
  const { data, updateEducation } = useAppData();
  const isOpen = openId === 'editEducation';
  const ed = data.education.find(x => x.id === payload);
  const [form, setForm] = useState(null);

  useEffect(() => { 
    if (ed) setForm({ university: ed.university, program: ed.program, status: ed.status }); 
  }, [ed, isOpen]); // Fixed: added ed as dependency

  if (!ed || !form) return null;

  const submit = (e) => {
    e.preventDefault();
    updateEducation(ed.id, form);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Pencil />} title="Edit application">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Institution</label><input type="text" value={form.university} onChange={e => setForm({ ...form, university: e.target.value })} required /></div>
        <div className="formGroup"><label>Program</label><input type="text" value={form.program} onChange={e => setForm({ ...form, program: e.target.value })} /></div>
        <div className="formGroup"><label>Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="accepted">Accepted</option><option value="pending">Pending</option>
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