import React from 'react';
import { Plus, Search, Pencil, Trash2, Briefcase, Users, TrendingUp, Clock, Play, Check, Send, MessageCircle } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import styles from './Work.module.css';

export default function Work() {
  const { data, deleteWork, showToast } = useAppData();
  const { openModal } = useModal();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Work &amp; income</h1><p>Jobs, gigs, and hiring — sorted.</p></div>
        <div className="pageActions">
          <button className="btn btnPrimary btnSm" onClick={() => openModal('postJob')}><Plus /> Post job</button>
          <button className="btn btnOutline btnSm" onClick={() => openModal('findGig')}><Search /> Find gig</button>
        </div>
      </div>

      {data.work.length === 0 ? (
        <div className="emptyState">
          <Briefcase /><h3>No jobs or gigs</h3>
          <div className="emptyActions">
            <button className="btn btnPrimary btnSm" onClick={() => openModal('postJob')}><Plus /> Post job</button>
            <button className="btn btnOutline btnSm" onClick={() => openModal('findGig')}><Search /> Find gig</button>
          </div>
        </div>
      ) : (
        <div className="cardGrid">
          {data.work.map(w => (
            <div className="card" key={w.id}>
              <div className="cardHead">
                <div className="iconBg">{w.status === 'active' ? <Briefcase /> : <Users />}</div>
                <div className="rowActions">
                  <span className={`badge ${w.status === 'active' ? 'badgeOn' : 'badgeWarn'}`}>{w.status}</span>
                  <button className="btn btnGhost btnXs" onClick={() => openModal('editWork', w.id)}><Pencil /></button>
                  <button className="btn btnDanger btnXs" onClick={() => { if (window.confirm('Remove this job?')) deleteWork(w.id); }}><Trash2 /></button>
                </div>
              </div>
              <h3>{w.title}</h3><p>{w.company} · {w.rate} · {w.location}</p>
              <div className="meta">{w.progress ? <><TrendingUp /> {w.progress}% complete · Due {w.due}</> : <><Clock /> Posted {w.posted || 'recently'}</>}</div>
              <div className="actions">
                {w.status === 'active' ? (
                  <>
                    <button className="btn btnPrimary btnSm" onClick={() => showToast('Opening project...', 'info')}><Play /> Continue</button>
                    <button className="btn btnOutline btnSm" onClick={() => showToast('Submitting for review...', 'info')}><Check /> Submit</button>
                  </>
                ) : (
                  <>
                    <button className="btn btnPrimary btnSm" onClick={() => showToast(`Applying for ${w.title}...`, 'info')}><Send /> Apply</button>
                    <button className="btn btnOutline btnSm" onClick={() => showToast('Messaging client...', 'info')}><MessageCircle /></button>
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
