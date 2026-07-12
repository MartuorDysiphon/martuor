import React, { useState } from 'react';
import { GraduationCap, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './ApplyUniversityModal.module.css';

const UNIS = ['University of Cape Town', 'Stellenbosch University', 'University of Pretoria', 'University of the Witwatersrand', 'University of Melbourne', 'University of Cambridge'];
const EMPTY = { university: UNIS[0], program: '', statement: '' };

export default function ApplyUniversityModal() {
  const { openId, closeModal } = useModal();
  const { applyUniversity } = useAppData();
  const isOpen = openId === 'applyUniversity';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (applyUniversity({ university: form.university, program: form.program })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<GraduationCap />} title="Apply to varsity">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Institution</label>
          <select value={form.university} onChange={e => setForm({ ...form, university: e.target.value })}>
            {UNIS.map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div className="formGroup"><label>Program</label><input type="text" placeholder="e.g. BSc Computer Science" value={form.program} onChange={e => setForm({ ...form, program: e.target.value })} required /></div>
        <div className="formGroup"><label>Personal statement</label><textarea rows="4" placeholder="Why are you applying?" value={form.statement} onChange={e => setForm({ ...form, statement: e.target.value })} /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Submit application</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
