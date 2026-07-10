import React from 'react';
import { BANKS } from '../../data/constants.js';
import styles from './BankCard.module.css';

export default function BankCard({ card, onClick }) {
  const bank = BANKS[card.bank];
  return (
    <div className={styles.bankCard} style={{ background: bank.gradient }} onClick={onClick}>
      <div className={styles.wave} />
      <div className={styles.top}>
        <div>
          <div className={styles.bank}>{bank.name}</div>
          <div className={styles.type}>{card.typeLabel} account</div>
        </div>
        <div className={styles.chip} />
      </div>
      <div className={styles.mid}>
        <div className={styles.number}><span>•••• •••• ••••</span>{card.number}</div>
      </div>
      <div className={styles.bottom}>
        <div>
          <div className={styles.holder}>{card.holder}</div>
          <div className={styles.balance}>{card.currency} {card.balance.toLocaleString()}</div>
        </div>
        <div className={styles.expiry}>Exp {card.expiry}</div>
      </div>
    </div>
  );
}
