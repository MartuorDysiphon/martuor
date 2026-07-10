import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext.jsx';
import styles from './ToastContainer.module.css';

const ICONS = { success: CheckCircle, error: AlertCircle, info: Info };

export default function ToastContainer() {
  const { toasts, dismissToast } = useAppData();
  return (
    <div className={styles.container}>
      {toasts.map(t => {
        const Icon = ICONS[t.type] || CheckCircle;
        return (
          <div key={t.id} className={`${styles.toast} ${t.type === 'error' ? styles.error : ''}`}>
            <div className={styles.icon}><Icon /></div>
            <div className={styles.msg}>{t.message}</div>
            <button className={styles.closeBtn} onClick={() => dismissToast(t.id)} aria-label="Dismiss"><X /></button>
          </div>
        );
      })}
    </div>
  );
}
