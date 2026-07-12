import React from 'react';
import { useUser } from '@clerk/clerk-react';
import { Zap, PlaneTakeoff, Home, Briefcase, GraduationCap, Clock, Inbox, TrendingUp } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { data, deleteTrip, showToast } = useAppData();
  const { openModal } = useModal();
  const { user } = useUser();
  const firstName = user?.firstName || data.user.name.split(' ')[0];

  const total = data.balance.total;
  const currentHousing = data.housing.find(h => h.status === 'current');

  const items = [];
  data.trips.slice(0, 2).forEach(t => items.push({
    type: 'Travel', Icon: PlaneTakeoff, title: `${t.from} → ${t.to}`, details: `${t.airline} · ${t.date}`, meta: `R${t.price} · ${t.status}`,
    actions: [
      { label: 'View', onClick: () => showToast('Opening flight details...', 'info') },
      { label: 'Cancel', danger: true, onClick: () => deleteTrip(t.id) }
    ]
  }));
  if (currentHousing) items.push({
    type: 'Housing', Icon: Home, title: `${currentHousing.type} in ${currentHousing.location}`, details: `${currentHousing.beds} beds · Move-in ${currentHousing.moveIn}`, meta: `${currentHousing.currency} ${currentHousing.price}`,
    actions: [
      { label: 'View', onClick: () => openModal('housingDetail', currentHousing.id) },
      { label: 'Contact', onClick: () => showToast('Contacting landlord...', 'info') }
    ]
  });
  const activeWork = data.work.find(w => w.status === 'active');
  if (activeWork) items.push({
    type: 'Work', Icon: Briefcase, title: activeWork.title, details: `${activeWork.company} · ${activeWork.rate}`, meta: `${activeWork.progress}% complete`,
    actions: [
      { label: 'Continue', onClick: () => showToast('Opening project...', 'info') },
      { label: 'Submit', onClick: () => showToast('Submitting...', 'info') }
    ]
  });
  if (data.education[0]) {
    const e = data.education[0];
    items.push({
      type: 'Education', Icon: GraduationCap, title: e.university, details: e.program, meta: e.status.toUpperCase(),
      actions: [{ label: 'View', onClick: () => showToast('Opening application...', 'info') }]
    });
  }

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div>
          <div className="eyebrow">Howzit</div>
          <h1>Welcome back, {firstName}</h1>
          <p>Here's what's happening across your life, all in one place.</p>
        </div>
        <div className="pageActions">
          <button className="btn btnPrimary btnSm" onClick={() => openModal('quickAction')}><Zap /> Quick action</button>
        </div>
      </div>

      <div className="statsGrid">
        <div className="statCard"><div className="label">Total balance</div><div className="value">R{total.toLocaleString()}</div><div className="change"><TrendingUp /> +12.4% this month</div></div>
        <div className="statCard"><div className="label">Active trips</div><div className="value">{data.trips.length}</div><div className="change">Plan your next getaway</div></div>
        <div className="statCard"><div className="label">Housing</div><div className="value">{currentHousing ? currentHousing.location.split(',')[0] : 'None'}</div><div className="change">Find your spot</div></div>
        <div className="statCard"><div className="label">Education</div><div className="value">{data.education.length} apps</div><div className="change">Apply to varsity</div></div>
      </div>

      <div className="sectionLabel"><Clock /> Recent activity</div>
      {items.length === 0 ? (
        <div className="emptyState"><Inbox /><h3>No recent activity yet</h3><p>Start using Martuor to see it here.</p></div>
      ) : (
        <div className="cardGrid">
          {items.slice(0, 4).map((item, i) => (
            <div className="card" key={i}>
              <div className="cardHead"><div className="iconBg"><item.Icon /></div><span className="badge">{item.type}</span></div>
              <h3>{item.title}</h3><p>{item.details}</p>
              <div className="meta"><Clock /> {item.meta}</div>
              <div className="actions">
                {item.actions.map((a, j) => (
                  <button key={j} className={`btn ${a.danger ? 'btnDanger' : 'btnPrimary'} btnSm`} onClick={a.onClick}>{a.label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
