import React from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { ecosystemIcon } from '../../data/constants.js';
import { Icon } from '../../data/iconMap.jsx';
import styles from './Ecosystem.module.css';

export default function Ecosystem() {
  const { data, showToast } = useAppData();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader"><div><h1>Ecosystem layer</h1><p>Government services, marketplace, and unified data.</p></div></div>

      <div className="cardGrid">
        {data.ecosystem.map(e => (
          <div className="card" key={e.id}>
            <div className="cardHead"><div className="iconBg"><Icon name={ecosystemIcon(e.title)} /></div><span className={`badge ${e.status === 'connected' || e.status === 'live' ? 'badgeOn' : 'badgeWarn'}`}>{e.status}</span></div>
            <h3>{e.title}</h3><p>{e.description}</p>
            {e.status === 'connected' && <div className="meta"><BadgeCheck /> All services connected</div>}
            <div className="actions"><button className="btn btnPrimary btnSm" onClick={() => showToast(`Opening ${e.title}...`, 'info')}><ArrowRight /> {e.status === 'connected' ? 'Manage' : 'Access'}</button></div>
          </div>
        ))}
      </div>
    </section>
  );
}
