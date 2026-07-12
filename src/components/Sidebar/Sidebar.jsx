import React from 'react';
import { NavLink } from 'react-router-dom';
import { useUser, UserButton } from '@clerk/clerk-react';
import {
  ChevronRight, LayoutGrid, IdCard, Plane, Wallet, Home, Briefcase,
  GraduationCap, Utensils, Layers
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import RouteBlur from '../RouteBlur/RouteBlur.jsx';
import styles from './Sidebar.module.css';

const NAV = [
  { to: '/', end: true, icon: LayoutGrid, label: 'Dashboard' },
  { to: '/identity', icon: IdCard, label: 'Identity', badge: 'documents' },
  { to: '/travel', icon: Plane, label: 'Travel', badge: 'trips' },
  { to: '/finance', icon: Wallet, label: 'Finance', badge: 'balance' },
  { to: '/housing', icon: Home, label: 'Housing', badge: 'housing' },
  { to: '/work', icon: Briefcase, label: 'Work', badge: 'work' },
  { to: '/education', icon: GraduationCap, label: 'Education', badge: 'education' },
  { to: '/services', icon: Utensils, label: 'Lifestyle' },
  { to: '/ecosystem', icon: Layers, label: 'Ecosystem' }
];

export default function Sidebar({ expanded, onToggle, blurActive }) {
  const { data } = useAppData();
  const { user } = useUser();

  const badgeValue = (key) => {
    if (key === 'documents') return data.documents.length;
    if (key === 'trips') return data.trips.length;
    if (key === 'housing') return data.housing.length;
    if (key === 'work') return data.work.length;
    if (key === 'education') return data.education.length;
    if (key === 'balance') return 'R' + (data.balance.total / 1000).toFixed(1) + 'k';
    return '';
  };

  const displayName = user?.fullName || user?.firstName || data.user.name;
  const displayEmail = user?.primaryEmailAddress?.emailAddress || data.user.email;

  return (
    <aside className={`${styles.sidebar} ${expanded ? styles.expanded : ''}`}>
      <RouteBlur active={blurActive} local />
      <div className={styles.sideTop}>
        <NavLink to="/" className={styles.logo}>
          <div className={styles.logoMark}>
            <img src="./martuor.png" alt="Martuor" />
          </div>
        </NavLink>
        <button className={styles.sideToggle} onClick={onToggle} title="Expand sidebar">
          <ChevronRight />
        </button>
      </div>

      <ul className={styles.nav}>
        {NAV.map(item => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className={({ isActive }) => isActive ? styles.active : ''}>
              <span className={styles.icon}><item.icon /></span>
              <span className={styles.label}>{item.label}</span>
              {item.badge && <span className={styles.badgeNav}>{badgeValue(item.badge)}</span>}
            </NavLink>
          </li>
        ))}
      </ul>

      <hr className={styles.divider} />

      <div className={styles.user}>
        <div className={styles.avatarSlot}>
          <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: styles.avatarBox } }} />
        </div>
        <div className={styles.userInfo}>
          <div className={styles.name}>{displayName}</div>
          <div className={styles.email}>{displayEmail}</div>
        </div>
      </div>
    </aside>
  );
}
