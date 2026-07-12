import React from 'react';
import { Home, Phone } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './HousingDetailModal.module.css';

export default function HousingDetailModal() {
  const { openId, payload, closeModal } = useModal();
  const { data, showToast } = useAppData();
  const isOpen = openId === 'housingDetail';
  const h = data.housing.find(x => x.id === payload);

  if (!h) return null;

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Home />} title="Property details">
      <div className={styles.body}>
      <h3 style={{ marginBottom: 4, color: '#fff', fontFamily: 'var(--font-d)' }}>{h.type} in {h.location}</h3>
      <p style={{ color: 'var(--g500)', marginBottom: 16, fontSize: '.85rem' }}>{h.beds} bed{h.beds > 1 ? 's' : ''}, {h.baths} bath{h.baths > 1 ? 's' : ''} · {h.size}</p>
      <p style={{ marginBottom: 16, color: 'var(--g300)', fontSize: '.85rem' }}>{h.description || 'No description provided.'}</p>
      <div className="detailGrid">
        <div className="detailTile"><span>Rent</span><strong>{h.currency} {h.price}</strong></div>
        <div className="detailTile"><span>Move-in</span><strong>{h.moveIn || 'TBD'}</strong></div>
        <div className="detailTile"><span>Status</span><strong>{h.status.charAt(0).toUpperCase() + h.status.slice(1)}</strong></div>
        <div className="detailTile"><span>Type</span><strong>{h.type}</strong></div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn btnPrimary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { closeModal(); showToast(`Contacting ${h.status === 'current' ? 'landlord' : 'agent'}...`, 'info'); }}><Phone /> Contact</button>
        <button className="btn btnOutline" onClick={closeModal}>Close</button>
      </div>
      </div>
    </Modal>
  );
}
