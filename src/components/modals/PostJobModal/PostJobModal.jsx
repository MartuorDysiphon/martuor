import React, { useState } from 'react';
import { Briefcase, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './PostJobModal.module.css';

const EMPTY = { title: '', company: 'Private client', desc: '', rate: '', location: '' };

export default function PostJobModal() {
  const { openId, closeModal } = useModal();
  const { postJob } = useAppData();
  const isOpen = openId === 'postJob';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    if (postJob({ title: form.title, company: form.company, rate: form.rate, location: form.location })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Briefcase />} title="Post a job">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Job title</label><input type="text" placeholder="e.g. Cleaner, Tutor, Developer" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="formGroup"><label>Company / client</label><input type="text" placeholder="Company name" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></div>
        <div className="formGroup"><label>Description</label><textarea rows="3" placeholder="Describe the role..." value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} /></div>
        <div className="formRow">
          <div className="formGroup"><label>Rate</label><input type="text" placeholder="R250/hr or R5000" value={form.rate} onChange={e => setForm({ ...form, rate: e.target.value })} /></div>
          <div className="formGroup"><label>Location</label><input type="text" placeholder="City or remote" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Post job</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
