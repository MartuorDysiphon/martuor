import React from 'react';
import { Plus, Building2, PlaneTakeoff, MapPin, QrCode, CalendarPlus, Ticket, Eye, X, Plane, Hotel, Car } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';
import styles from './Travel.module.css';

export default function Travel() {
  const { data, deleteTrip, deleteBooking, showToast } = useAppData();
  const { openModal } = useModal();

  return (
    <section className={`pageAnim ${styles.page}`}>
      <div className="pageHeader">
        <div><h1>Travel &amp; movement</h1><p>Book flights, stays, and manage every journey.</p></div>
        <div className="pageActions">
          <button className="btn btnPrimary btnSm" onClick={() => openModal('bookFlight')}><Plus /> Book flight</button>
          <button className="btn btnOutline btnSm" onClick={() => openModal('bookAccommodation')}><Building2 /> Book stay</button>
        </div>
      </div>

      <div className="sectionLabel"><Plane /> Your trips</div>
      {data.trips.length === 0 ? (
        <div className="emptyState">
          <Plane /><h3>No trips booked yet</h3>
          <button className="btn btnPrimary btnSm" onClick={() => openModal('bookFlight')} style={{ marginTop: 10 }}><Plus /> Book a flight</button>
        </div>
      ) : (
        <div className="cardGrid">
          {data.trips.map(trip => (
            <div className="card cardHighlight" key={trip.id}>
              <div className="cardHead">
                <div className="iconBg"><PlaneTakeoff /></div>
                <div className="rowActions"><span className="badge badgeOn">{trip.status}</span><button className="btn btnDanger btnXs" onClick={() => deleteTrip(trip.id)} title="Cancel"><X /></button></div>
              </div>
              <h3>{trip.from} → {trip.to}</h3><p>{trip.airline} {trip.flight} · {trip.date} · {trip.time}</p>
              <div className="meta"><MapPin /> {trip.gate || 'Gate TBD'} · R{trip.price}</div>
              <div className="actions">
                <button className="btn btnPrimary btnSm" onClick={() => showToast('Opening boarding pass...', 'info')}><QrCode /> Boarding pass</button>
                <button className="btn btnOutline btnSm" onClick={() => showToast('Checking in...', 'info')}>Check in</button>
                <button className="btn btnOutline btnSm" onClick={() => showToast('Adding to calendar...', 'info')}><CalendarPlus /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="sectionLabel"><Ticket /> Your bookings</div>
      <div className="card" style={{ padding: '6px 20px' }}>
        {data.bookings.length === 0 ? (
          <div className="emptyState"><p style={{ color: 'var(--g500)' }}>No bookings yet.</p></div>
        ) : (
          data.bookings.map(b => (
            <div className="listItem" key={b.id}>
              <div className="listLeft">
                <div className="listIcon">{b.type === 'Hotel' ? <Hotel /> : <Car />}</div>
                <div className="listInfo"><div className="title">{b.title}</div><div className="sub">{b.location} · {b.dates}</div></div>
              </div>
              <div className="listRight">
                <span className="statusChip statusChipOn">{b.status}</span>
                <button className="btn btnOutline btnXs" onClick={() => showToast('Opening booking...', 'info')}><Eye /></button>
                <button className="btn btnDanger btnXs" onClick={() => deleteBooking(b.id)}><X /></button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
