import React from 'react';
import { Plus, Eye, Download, Pencil, Trash2, BadgeCheck, Hourglass, FileText } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import { docIcon } from '../../data/constants.js';
import { Icon } from '../../data/iconMap.jsx';
import styles from './Identity.module.css';

export default function Identity() {
  const { data, deleteDocument, showToast } = useAppData();
  const { openModal } = useModal();

  const total = data.documents.length;
  const verified = data.documents.filter(d => d.status === 'verified').length;

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Identity &amp; documents</h1><p>Your verified digital identity, ready wherever you go.</p></div>
        <div className="pageActions"><button className="btn btnPrimary btnSm" onClick={() => openModal('addDocument')}><Plus /> Add document</button></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 26 }}>
        <div className="statCard"><div className="label">Verification status</div><div className="value" style={{ fontSize: '1.15rem' }}>Verified</div><div className="change">{verified} documents verified</div></div>
        <div className="statCard"><div className="label">Documents stored</div><div className="value">{total}</div><div className="change">{verified} verified · {total - verified} pending</div></div>
      </div>

      {total === 0 ? (
        <div className="emptyState">
          <FileText /><h3>No documents yet</h3>
          <button className="btn btnPrimary btnSm" onClick={() => openModal('addDocument')} style={{ marginTop: 10 }}><Plus /> Add document</button>
        </div>
      ) : (
        <div className="cardGrid">
          {data.documents.map(doc => (
            <div className={`card ${doc.status === 'verified' ? 'cardHighlight' : ''}`} key={doc.id}>
              <div className="cardHead">
                <div className="iconBg"><Icon name={docIcon(doc.type)} /></div>
                <div className="rowActions">
                  <span className={`badge ${doc.status === 'verified' ? 'badgeOn' : 'badgeWarn'}`}>{doc.status}</span>
                  <button className="btn btnGhost btnXs" onClick={() => openModal('documentView', doc.id)} title="View"><Eye /></button>
                  <button className="btn btnGhost btnXs" onClick={() => openModal('editDocument', doc.id)} title="Edit"><Pencil /></button>
                  <button className="btn btnDanger btnXs" onClick={() => { if (window.confirm('Delete this document permanently?')) deleteDocument(doc.id); }} title="Delete"><Trash2 /></button>
                </div>
              </div>
              <h3>{doc.title}</h3><p>{doc.type} · {doc.ref || 'No reference'}</p>
              <div className="meta">
                {doc.status === 'verified' ? <><BadgeCheck /> Verified {doc.date}</> : <><Hourglass /> Pending verification</>}
                {doc.expiry ? ` · Expires ${new Date(doc.expiry).toLocaleDateString()}` : ''}
              </div>
              <div className="actions">
                <button className="btn btnPrimary btnSm" onClick={() => openModal('documentView', doc.id)}><Eye /> View</button>
                <button className="btn btnOutline btnSm" onClick={() => showToast(`Downloading ${doc.title}...`, 'info')}><Download /> Download</button>
                <button className="btn btnOutline btnSm" onClick={() => openModal('editDocument', doc.id)}><Pencil /> Edit</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
