import React from 'react';
import { Tag, Heart, X, Clock, Utensils } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { serviceCatIcon } from '../../data/constants.js';
import { Icon } from '../../data/iconMap.jsx';
import styles from './Services.module.css';

export default function Services() {
  const { data, deleteService, showToast } = useAppData();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Daily services &amp; lifestyle</h1><p>Events, dining, deals, and rewards near you.</p></div>
        <div className="pageActions"><button className="btn btnPrimary btnSm" onClick={() => showToast('Opening the deals marketplace...', 'info')}><Tag /> View deals</button></div>
      </div>

      {data.services.length === 0 ? (
        <div className="emptyState"><Utensils /><h3>No services available</h3><p>Check back later for deals and events.</p></div>
      ) : (
        <div className="cardGrid">
          {data.services.map(s => (
            <div className="card" key={s.id}>
              <div className="cardHead"><div className="iconBg"><Icon name={serviceCatIcon(s.category)} /></div><span className={`badge ${s.status === 'live' ? 'badgeOn' : 'badgeWarn'}`}>{s.status}</span></div>
              <h3>{s.title}</h3><p>{s.location} · {s.details}</p>
              <div className="meta"><Clock /> {s.status === 'live' ? 'Available now' : s.status === 'upcoming' ? 'Coming soon' : 'Limited time offer'}</div>
              <div className="actions">
                <button className="btn btnPrimary btnSm" onClick={() => showToast(`${s.status === 'live' ? 'Booking' : s.status === 'upcoming' ? 'Getting tickets' : 'Claiming'}...`, 'info')}>
                  {s.status === 'live' ? 'Book now' : s.status === 'upcoming' ? 'Get tickets' : 'Claim now'}
                </button>
                <button className="btn btnOutline btnSm" onClick={() => showToast('Saved to favourites', 'info')}><Heart /></button>
                <button className="btn btnDanger btnSm" onClick={() => { if (window.confirm('Remove this service?')) deleteService(s.id); }}><X /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
