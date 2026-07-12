import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Plane, Wallet, Home, User } from 'lucide-react';
import RouteBlur from '../RouteBlur/RouteBlur.jsx';
import styles from './BottomNav.module.css';

const NAV = [
  { to: '/', end: true, icon: LayoutGrid, label: 'Home' },
  { to: '/travel', icon: Plane, label: 'Travel' },
  { to: '/finance', icon: Wallet, label: 'Finance' },
  { to: '/housing', icon: Home, label: 'Home+' },
  { to: '/identity', icon: User, label: 'Profile' }
];

function spawnRipple(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = styles.ripple;
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  el.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

export default function BottomNav({ blurActive }) {
  return (
    <nav className={styles.bottomNav}>
      <div className={styles.inner}>
        <RouteBlur active={blurActive} local />
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={spawnRipple}
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
          >
            <item.icon />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
