import React, { useState } from 'react';
import { Wallet, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import { BANKS } from '../../../data/constants.js';
import styles from './AddFundsModal.module.css';

export default function AddFundsModal() {
  const { openId, closeModal } = useModal();
  const { data, addFunds } = useAppData();
  const isOpen = openId === 'addFunds';
  const [amount, setAmount] = useState('');
  const [cardId, setCardId] = useState(data.cards[0]?.id || '');
  const [method, setMethod] = useState('Instant EFT');

  const submit = (e) => {
    e.preventDefault();
    if (addFunds({ amount: parseFloat(amount), cardId: parseInt(cardId) })) {
      setAmount('');
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Wallet />} title="Add funds">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Amount (ZAR)</label><input type="number" step="0.01" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} required /></div>
        <div className="formGroup"><label>From account</label>
          <select value={cardId} onChange={e => setCardId(e.target.value)}>
            {data.cards.map(c => <option key={c.id} value={c.id}>{BANKS[c.bank].name} · {c.typeLabel} •••• {c.number}</option>)}
          </select>
        </div>
        <div className="formGroup"><label>Method</label>
          <select value={method} onChange={e => setMethod(e.target.value)}>
            <option>Instant EFT</option><option>Card</option><option>Bank transfer</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Add funds</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
