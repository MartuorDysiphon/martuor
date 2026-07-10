import React from 'react';
import { FileText, Download, Pencil, Trash2 } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import { docIcon } from '../../../data/constants.js';
import { Icon } from '../../../data/iconMap.jsx';
import styles from './DocumentViewModal.module.css';

export default function DocumentViewModal() {
  const { openId, payload, closeModal, openModal } = useModal();
  const { data, deleteDocument, showToast } = useAppData();
  const isOpen = openId === 'documentView';
  const doc = data.documents.find(d => d.id === payload);

  if (!doc) return null;

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<FileText />} title="Document details">
      <div className={styles.headRow}>
        <div className={styles.iconBg}><Icon name={docIcon(doc.type)} /></div>
        <div>
          <div className={styles.title}>{doc.title}</div>
          <div className={styles.sub}>{doc.type} · {doc.status.toUpperCase()}</div>
        </div>
      </div>
      <div className="detailGrid">
        <div className="detailTile"><span>Reference</span><strong>{doc.ref || 'N/A'}</strong></div>
        <div className="detailTile"><span>Status</span><strong>{doc.status.toUpperCase()}</strong></div>
        <div className="detailTile"><span>Date added</span><strong>{doc.date}</strong></div>
        <div className="detailTile"><span>Expiry</span><strong>{doc.expiry ? new Date(doc.expiry).toLocaleDateString() : 'N/A'}</strong></div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn btnPrimary" onClick={() => showToast(`Downloading ${doc.title}...`, 'info')}><Download /> Download</button>
        <button className="btn btnOutline" onClick={() => { closeModal(); openModal('editDocument', doc.id); }}><Pencil /> Edit</button>
        <button className="btn btnDanger" onClick={() => { closeModal(); deleteDocument(doc.id); }}><Trash2 /> Delete</button>
      </div>
    </Modal>
  );
}
