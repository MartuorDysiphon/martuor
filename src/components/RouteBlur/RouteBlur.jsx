import React from 'react';
import styles from './RouteBlur.module.css';

export default function RouteBlur({ active, local }) {
  return <div className={`${styles.overlay} ${local ? styles.local : ''} ${active ? styles.active : ''}`} />;
}
