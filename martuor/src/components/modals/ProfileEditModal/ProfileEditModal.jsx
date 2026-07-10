import React, { useState, useEffect } from 'react';
import { UserCog, Camera, RotateCcw, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './ProfileEditModal.module.css';

export default function ProfileEditModal() {
  const { openId, closeModal } = useModal();
  const { data, saveProfile, setAvatar, showToast } = useAppData();
  const isOpen = openId === 'profileEdit';
  const [form, setForm] = useState(data.user);

  useEffect(() => { if (isOpen) setForm(data.user); }, [isOpen, data.user]);

  const submit = (e) => {
    e.preventDefault();
    saveProfile(form);
    closeModal();
  };

  const changeAvatar = () => {
    const initials = window.prompt('Enter your initials (2-3 characters):', data.user.avatar);
    if (initials && initials.trim().length > 0) {
      setAvatar(initials.trim().toUpperCase().slice(0, 3));
      showToast('Avatar updated', 'success');
    }
  };
  const resetAvatar = () => {
    const initials = data.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    setAvatar(initials);
    showToast('Avatar reset', 'info');
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<UserCog />} title="Edit profile">
      <form onSubmit={submit}>
        <div className={styles.avatarRow}>
          <div className={styles.avatarPreview}>{data.user.avatar}</div>
          <div className={styles.avatarActions}>
            <button type="button" className="btn btnOutline btnSm" onClick={changeAvatar}><Camera /> Change photo</button>
            <button type="button" className="btn btnGhost btnSm" onClick={resetAvatar}><RotateCcw /> Reset</button>
          </div>
        </div>
        <div className="formGroup"><label>Full name</label><input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
        <div className="formGroup"><label>Email address</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
        <div className="formGroup"><label>Phone number</label><input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
        <div className="formGroup"><label>Bio</label><textarea rows="3" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} /></div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Save changes</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
