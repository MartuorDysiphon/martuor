import React, { useState } from 'react';
import { Ticket, Check } from 'lucide-react';
import Modal from '../../Modal/Modal.jsx';
import { useModal } from '../../../context/ModalContext.jsx';
import { useAppData } from '../../../context/AppDataContext.jsx';
import styles from './BuyVoucherModal.module.css';

const EMPTY = { type: '1ForYou / 1Voucher', amount: 'R50' };

export default function BuyVoucherModal() {
  const { openId, closeModal } = useModal();
  const { buyVoucher } = useAppData();
  const isOpen = openId === 'buyVoucher';
  const [form, setForm] = useState(EMPTY);

  const submit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount.replace('R', ''));
    if (buyVoucher({ type: form.type, amount })) {
      setForm(EMPTY);
      closeModal();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} icon={<Ticket />} title="Buy a voucher">
      <form onSubmit={submit} className={styles.body}>
        <div className="formGroup"><label>Voucher type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>1ForYou / 1Voucher</option><option>OTT Voucher</option><option>Blu Voucher</option><option>EasyPay</option><option>Ringa Voucher</option>
          </select>
        </div>
        <div className="formGroup"><label>Amount (ZAR)</label>
          <select value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}>
            <option>R30</option><option>R50</option><option>R100</option><option>R200</option><option>R500</option>
          </select>
        </div>
        <div className="formActions">
          <button type="submit" className="btn btnPrimary"><Check /> Generate voucher</button>
          <button type="button" className="btn btnOutline" onClick={closeModal}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}
