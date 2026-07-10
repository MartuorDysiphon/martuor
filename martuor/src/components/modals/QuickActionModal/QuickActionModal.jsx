import React from 'react';
import { Zap, Plane, Wallet, Smartphone, GraduationCap, Home, Briefcase, FilePlus } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import styles from './QuickActionModal.module.css';

const ACTIONS = [
  { id: 'bookFlight', icon: Plane, label: 'Book flight' },
  { id: 'addFunds', icon: Wallet, label: 'Add funds' },
  { id: 'buyAirtime', icon: Smartphone, label: 'Buy airtime' },
  { id: 'applyUniversity', icon: GraduationCap, label: 'Apply to varsity' },
  { id: 'listHousing', icon: Home, label: 'List property' },
  { id: 'postJob', icon: Briefcase, label: 'Post a job' },
  { id: 'addDocument', icon: FilePlus, label: 'Add document' }
];

export default function QuickActionModal() {
  const { openId, openModal, closeModal } = useModal();
  return (
    <Modal isOpen={openId === 'quickAction'} onClose={closeModal} icon={<Zap />} title="Quick action">
      <div className={styles.list}>
        {ACTIONS.map(a => (
          <button key={a.id} className="btn btnOutline" style={{ justifyContent: 'center' }} onClick={() => openModal(a.id)}>
            <a.icon /> {a.label}
          </button>
        ))}
      </div>
    </Modal>
  );
}
