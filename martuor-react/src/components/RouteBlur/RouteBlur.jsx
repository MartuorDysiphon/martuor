import React from 'react';
import styles from './RouteBlur.module.css';

export default function RouteBlur({ active }) {
  return <div className={`${styles.overlay} ${active ? styles.active : ''}`} />;
}
