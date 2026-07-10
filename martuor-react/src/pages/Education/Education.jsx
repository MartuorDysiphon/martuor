import React from 'react';
import { Plus, Pencil, Trash2, GraduationCap, BadgeCheck, Hourglass, FileText, RefreshCw, Upload, Landmark } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import styles from './Education.module.css';

export default function Education() {
  const { data, deleteEducation, showToast } = useAppData();
  const { openModal } = useModal();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Education access</h1><p>Varsity applications, courses, and verification.</p></div>
        <div className="pageActions"><button className="btn btnPrimary btnSm" onClick={() => openModal('applyUniversity')}><Plus /> Apply now</button></div>
      </div>

      {data.education.length === 0 ? (
        <div className="emptyState">
          <GraduationCap /><h3>No applications yet</h3>
          <button className="btn btnPrimary btnSm" onClick={() => openModal('applyUniversity')} style={{ marginTop: 10 }}><Plus /> Apply now</button>
        </div>
      ) : (
        <div className="cardGrid">
          {data.education.map(e => (
            <div className={`card ${e.status === 'accepted' ? 'cardHighlight' : ''}`} key={e.id}>
              <div className="cardHead">
                <div className="iconBg">{e.status === 'accepted' ? <Landmark /> : <GraduationCap />}</div>
                <div className="rowActions">
                  <span className={`badge ${e.status === 'accepted' ? 'badgeOn' : 'badgeWarn'}`}>{e.status}</span>
                  <button className="btn btnGhost btnXs" onClick={() => openModal('editEducation', e.id)}><Pencil /></button>
                  <button className="btn btnDanger btnXs" onClick={() => { if (window.confirm('Remove this application?')) deleteEducation(e.id); }}><Trash2 /></button>
                </div>
              </div>
              <h3>{e.university}</h3><p>{e.program} · {e.date}</p>
              <div className="meta">{e.status === 'accepted' ? <><BadgeCheck /> Accepted</> : <><Hourglass /> Under review</>}</div>
              <div className="actions">
                {e.status === 'accepted' ? (
                  <>
                    <button className="btn btnPrimary btnSm" onClick={() => showToast('Opening offer letter...', 'info')}><FileText /> View offer</button>
                    <button className="btn btnPrimary btnSm" onClick={() => showToast('Submitting enrollment...', 'info')}>Enrol</button>
                  </>
                ) : (
                  <>
                    <button className="btn btnPrimary btnSm" onClick={() => showToast('Checking status...', 'info')}><RefreshCw /> Check status</button>
                    <button className="btn btnOutline btnSm" onClick={() => showToast('Uploading additional docs...', 'info')}><Upload /> Add docs</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
