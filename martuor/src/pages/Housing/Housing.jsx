import React from 'react';
import { Plus, Search, Eye, Pencil, Trash2, BadgeCheck, Phone, Home } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import { housingIcon } from '../../data/constants.js';
import { Icon } from '../../data/iconMap.jsx';
import styles from './Housing.module.css';

export default function Housing() {
  const { data, deleteHousing, showToast } = useAppData();
  const { openModal } = useModal();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Housing &amp; living</h1><p>Find, book, and manage your home — anywhere.</p></div>
        <div className="pageActions">
          <button className="btn btnPrimary btnSm" onClick={() => openModal('listHousing')}><Plus /> List property</button>
          <button className="btn btnOutline btnSm" onClick={() => openModal('searchHousing')}><Search /> Search</button>
        </div>
      </div>

      {data.housing.length === 0 ? (
        <div className="emptyState">
          <Home /><h3>No properties yet</h3>
          <div className="emptyActions">
            <button className="btn btnPrimary btnSm" onClick={() => openModal('listHousing')}><Plus /> List property</button>
            <button className="btn btnOutline btnSm" onClick={() => openModal('searchHousing')}><Search /> Search</button>
          </div>
        </div>
      ) : (
        <div className="cardGrid">
          {data.housing.map(h => (
            <div className={`card ${h.status === 'current' ? 'cardHighlight' : ''}`} key={h.id}>
              <div className="cardHead">
                <div className="iconBg"><Icon name={housingIcon(h.type)} /></div>
                <div className="rowActions">
                  <span className={`badge ${h.status === 'current' ? 'badgeOn' : 'badgeWarn'}`}>{h.status}</span>
                  <button className="btn btnGhost btnXs" onClick={() => openModal('editHousing', h.id)}><Pencil /></button>
                  <button className="btn btnDanger btnXs" onClick={() => { if (window.confirm('Remove this property?')) deleteHousing(h.id); }}><Trash2 /></button>
                </div>
              </div>
              <h3>{h.type} in {h.location}</h3><p>{h.beds} bed{h.beds > 1 ? 's' : ''}, {h.baths} bath{h.baths > 1 ? 's' : ''} · {h.size}</p>
              <div className="meta"><BadgeCheck /> {h.status === 'current' ? `Move-in ${h.moveIn}` : 'Saved'} · {h.currency} {h.price}</div>
              <div className="actions">
                <button className="btn btnPrimary btnSm" onClick={() => openModal('housingDetail', h.id)}><Eye /> Details</button>
                <button className="btn btnOutline btnSm" onClick={() => showToast(`Contacting ${h.status === 'current' ? 'landlord' : 'agent'}...`, 'info')}><Phone /> Contact</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
