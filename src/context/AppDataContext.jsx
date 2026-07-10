import React, { createContext, useContext, useState, useCallback } from 'react';
import { initialData } from '../data/initialData.js';
import { BANKS, FX_RATES, todayStr } from '../data/constants.js';

const AppDataContext = createContext(null);

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}

export function AppDataProvider({ children }) {
  const [data, setData] = useState(initialData);
  const [toasts, setToasts] = useState([]);
  const [selectedBank, setSelectedBank] = useState('fnb');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
  }, []);
  const dismissToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  // const nextIdFor = (key) => {
  //   let val;
  //   setData(prev => {
  //     val = prev.nextId[key];
  //     return { ...prev, nextId: { ...prev.nextId, [key]: prev.nextId[key] + 1 } };
  //   });
  //   return val;
  // };

  // ---- Documents ----
  const addDocument = (doc) => {
    setData(prev => ({ ...prev, documents: [...prev.documents, { ...doc, id: prev.nextId.document, status: 'pending', date: todayStr() }], nextId: { ...prev.nextId, document: prev.nextId.document + 1 } }));
    showToast(`"${doc.title}" uploaded successfully`, 'success');
  };
  const updateDocument = (id, patch) => {
    setData(prev => ({ ...prev, documents: prev.documents.map(d => d.id === id ? { ...d, ...patch } : d) }));
    showToast('Document updated', 'success');
  };
  const deleteDocument = (id) => {
    setData(prev => ({ ...prev, documents: prev.documents.filter(d => d.id !== id) }));
    showToast('Document deleted', 'info');
  };

  // ---- Cards / accounts ----
  const addAccount = ({ nickname, type, last4, balance }) => {
    setData(prev => {
      const id = prev.nextId.card;
      const card = { id, bank: selectedBank, typeLabel: type, number: last4, balance, currency: 'ZAR', holder: prev.user.name.toUpperCase(), expiry: '12/29' };
      const cards = [...prev.cards, card];
      setCurrentCardIndex(cards.length - 1);
      return {
        ...prev,
        cards,
        balance: { total: prev.balance.total + balance, currencies: { ...prev.balance.currencies, ZAR: prev.balance.currencies.ZAR + balance } },
        nextId: { ...prev.nextId, card: id + 1 }
      };
    });
    showToast(`${BANKS[selectedBank].name} account "${nickname}" linked — now on one platform!`, 'success');
  };

  // ---- FX ----
  const previewFx = (from, to, amt) => {
    if (isNaN(amt) || amt <= 0) return null;
    const inZar = amt * FX_RATES[from];
    return inZar / FX_RATES[to];
  };
  const exchangeCurrency = (from, to, amount) => {
    if (isNaN(amount) || amount <= 0) { showToast('Please enter a valid amount', 'error'); return false; }
    if ((data.balance.currencies[from] || 0) < amount) { showToast(`Insufficient ${from} balance`, 'error'); return false; }
    const inZar = amount * FX_RATES[from];
    const converted = inZar / FX_RATES[to];
    setData(prev => {
      const currencies = { ...prev.balance.currencies, [from]: prev.balance.currencies[from] - amount, [to]: (prev.balance.currencies[to] || 0) + converted };
      const total = Object.entries(currencies).reduce((sum, [cur, val]) => sum + (val * FX_RATES[cur]) / FX_RATES.ZAR, 0);
      const tx = { id: prev.nextId.transaction, type: 'transfer', description: `FX exchange · ${from} → ${to}`, date: todayStr(), amount: -(amount * FX_RATES[from]), status: 'completed', category: 'Exchange' };
      return { ...prev, balance: { total, currencies }, transactions: [...prev.transactions, tx], nextId: { ...prev.nextId, transaction: prev.nextId.transaction + 1 } };
    });
    showToast(`Exchanged ${amount} ${from} → ${converted.toFixed(2)} ${to}`, 'success');
    return true;
  };

  // ---- Subscriptions ----
  const addSub = ({ name, cost, cycle }) => {
    setData(prev => ({ ...prev, subscriptions: [...prev.subscriptions, { id: prev.nextId.sub, name, category: 'Subscription', cost, cycle, status: 'active', next: 'Next billing cycle' }], nextId: { ...prev.nextId, sub: prev.nextId.sub + 1 } }));
    showToast(`${name} added to your subscriptions`, 'success');
  };
  const toggleSub = (id) => {
    setData(prev => {
      const sub = prev.subscriptions.find(s => s.id === id);
      const status = sub.status === 'active' ? 'paused' : 'active';
      showToast(`${sub.name} ${status === 'active' ? 'resumed' : 'paused'}`, 'info');
      return { ...prev, subscriptions: prev.subscriptions.map(s => s.id === id ? { ...s, status } : s) };
    });
  };
  const deleteSub = (id) => {
    setData(prev => ({ ...prev, subscriptions: prev.subscriptions.filter(s => s.id !== id) }));
    showToast('Subscription cancelled', 'info');
  };

  // ---- Spend helper (quick-pay flows) ----
  const spend = (amount, tx) => {
    if (data.balance.total < amount) { showToast('Insufficient balance', 'error'); return false; }
    setData(prev => ({
      ...prev,
      balance: { total: prev.balance.total - amount, currencies: { ...prev.balance.currencies, ZAR: prev.balance.currencies.ZAR - amount } },
      transactions: [...prev.transactions, { ...tx, id: prev.nextId.transaction }],
      nextId: { ...prev.nextId, transaction: prev.nextId.transaction + 1 }
    }));
    return true;
  };

  const buyAirtime = ({ network, type, number, amount }) => {
    if (!spend(amount, { type: 'airtime', description: `${type} · ${network} · ${number}`, date: todayStr(), amount: -amount, status: 'completed', category: 'Airtime' })) return false;
    showToast(`R${amount} ${type.toLowerCase()} sent to ${number}`, 'success');
    return true;
  };
  const buyElectricity = ({ provider, meter, amount }) => {
    if (!spend(amount, { type: 'electricity', description: `Electricity · ${provider} · Meter ${meter}`, date: todayStr(), amount: -amount, status: 'completed', category: 'Utilities' })) return false;
    const token = Array.from({ length: 4 }, () => Math.floor(1000 + Math.random() * 9000)).join(' ');
    showToast(`Token generated: ${token} — R${amount} loaded`, 'success');
    return true;
  };
  const buyVoucher = ({ type, amount }) => {
    if (!spend(amount, { type: 'voucher', description: `${type} · R${amount}`, date: todayStr(), amount: -amount, status: 'completed', category: 'Voucher' })) return false;
    const code = Array.from({ length: 3 }, () => Math.floor(1000 + Math.random() * 9000)).join('-');
    showToast(`Voucher code ${code} generated`, 'success');
    return true;
  };
  const payAccount = ({ biller, ref, amount }) => {
    if (!spend(amount, { type: 'bill', description: `${biller} · Ref ${ref}`, date: todayStr(), amount: -amount, status: 'completed', category: 'Bill payment' })) return false;
    showToast(`R${amount} paid to ${biller}`, 'success');
    return true;
  };
  const addFunds = ({ amount, cardId }) => {
    if (isNaN(amount) || amount <= 0) { showToast('Please enter a valid amount', 'error'); return false; }
    setData(prev => {
      const card = prev.cards.find(c => c.id === cardId);
      const cards = prev.cards.map(c => c.id === cardId ? { ...c, balance: c.balance + amount } : c);
      const tx = { id: prev.nextId.transaction, type: 'funds', description: `Funds added · ${card ? BANKS[card.bank].name : 'Account'}`, date: todayStr(), amount, status: 'received', category: 'Deposit' };
      return {
        ...prev, cards,
        balance: { total: prev.balance.total + amount, currencies: { ...prev.balance.currencies, ZAR: prev.balance.currencies.ZAR + amount } },
        transactions: [...prev.transactions, tx],
        nextId: { ...prev.nextId, transaction: prev.nextId.transaction + 1 }
      };
    });
    showToast(`R${amount.toFixed(2)} added successfully`, 'success');
    return true;
  };

  // ---- Travel ----
  const bookFlight = ({ from, to, date }) => {
    if (!from || !to || !date) { showToast('Please fill in all required fields', 'error'); return false; }
    const formattedDate = new Date(date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' });
    const price = Math.floor(5000 + Math.random() * 15000);
    setData(prev => {
      const trip = {
        id: prev.nextId.trip, from, to, airline: 'Partner Airline', flight: 'FL' + Math.floor(100 + Math.random() * 900),
        date: formattedDate,
        time: String(Math.floor(Math.random() * 24)).padStart(2, '0') + ':' + String(Math.floor(Math.random() * 60)).padStart(2, '0'),
        gate: 'G' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + Math.floor(Math.random() * 30),
        status: 'confirmed', price
      };
      const tx = { id: prev.nextId.transaction, type: 'flight', description: `Flight · ${from} → ${to}`, date: todayStr(), amount: -price, status: 'completed', category: 'Travel' };
      return {
        ...prev,
        trips: [...prev.trips, trip],
        transactions: [...prev.transactions, tx],
        balance: { ...prev.balance, total: prev.balance.total - price },
        nextId: { ...prev.nextId, trip: prev.nextId.trip + 1, transaction: prev.nextId.transaction + 1 }
      };
    });
    showToast(`Flight booked! ${from} → ${to} for R${price}`, 'success');
    return true;
  };
  const deleteTrip = (id) => {
    setData(prev => {
      const trip = prev.trips.find(t => t.id === id);
      const trips = prev.trips.filter(t => t.id !== id);
      if (!trip) return { ...prev, trips };
      const tx = { id: prev.nextId.transaction, type: 'transfer', description: `Refund · ${trip.from} → ${trip.to}`, date: todayStr(), amount: trip.price, status: 'completed', category: 'Refund' };
      return { ...prev, trips, balance: { ...prev.balance, total: prev.balance.total + trip.price }, transactions: [...prev.transactions, tx], nextId: { ...prev.nextId, transaction: prev.nextId.transaction + 1 } };
    });
    showToast('Trip cancelled — refund processed', 'info');
  };
  const bookAccommodation = ({ destination, checkin, checkout }) => {
    if (!destination || !checkin || !checkout) { showToast('Please fill in all required fields', 'error'); return false; }
    setData(prev => ({ ...prev, bookings: [...prev.bookings, { id: prev.nextId.booking, type: 'Hotel', title: `Stay in ${destination}`, location: destination, dates: `${checkin} - ${checkout}`, status: 'active' }], nextId: { ...prev.nextId, booking: prev.nextId.booking + 1 } }));
    showToast(`Accommodation booked in ${destination}`, 'success');
    return true;
  };
  const deleteBooking = (id) => {
    setData(prev => ({ ...prev, bookings: prev.bookings.filter(b => b.id !== id) }));
    showToast('Booking cancelled', 'info');
  };

  // ---- Housing ----
  const listHousing = ({ type, location, price, currency, beds, baths, description }) => {
    if (!location || !price) { showToast('Please fill in location and price', 'error'); return false; }
    setData(prev => ({
      ...prev,
      housing: [...prev.housing, { id: prev.nextId.housing, type, location, price, currency, beds, baths, size: Math.floor(30 + Math.random() * 100) + 'm²', status: 'saved', moveIn: 'Available now', description: description || `Beautiful ${type.toLowerCase()} in ${location}` }],
      nextId: { ...prev.nextId, housing: prev.nextId.housing + 1 }
    }));
    showToast(`${type} listed in ${location}`, 'success');
    return true;
  };
  const updateHousing = (id, patch) => {
    setData(prev => ({ ...prev, housing: prev.housing.map(h => h.id === id ? { ...h, ...patch } : h) }));
    showToast('Property updated', 'success');
  };
  const deleteHousing = (id) => {
    setData(prev => ({ ...prev, housing: prev.housing.filter(h => h.id !== id) }));
    showToast('Property removed', 'info');
  };
  const searchHousing = ({ location }) => showToast(`Searching for properties in ${location}...`, 'info');

  // ---- Work ----
  const postJob = ({ title, company, rate, location }) => {
    if (!title) { showToast('Please enter a job title', 'error'); return false; }
    setData(prev => ({ ...prev, work: [...prev.work, { id: prev.nextId.work, title, company: company || 'Private client', rate: rate || 'TBD', location: location || 'Remote', status: 'open', posted: 'Just now' }], nextId: { ...prev.nextId, work: prev.nextId.work + 1 } }));
    showToast(`"${title}" posted successfully`, 'success');
    return true;
  };
  const updateWork = (id, patch) => {
    setData(prev => ({ ...prev, work: prev.work.map(w => w.id === id ? { ...w, ...patch } : w) }));
    showToast('Job updated', 'success');
  };
  const deleteWork = (id) => {
    setData(prev => ({ ...prev, work: prev.work.filter(w => w.id !== id) }));
    showToast('Job removed', 'info');
  };
  const findGig = ({ search }) => showToast(`Searching for "${search}" gigs...`, 'info');

  // ---- Education ----
  const applyUniversity = ({ university, program }) => {
    if (!program) { showToast('Please enter a program name', 'error'); return false; }
    setData(prev => ({ ...prev, education: [...prev.education, { id: prev.nextId.education, university, program, status: 'pending', date: '2026 intake' }], nextId: { ...prev.nextId, education: prev.nextId.education + 1 } }));
    showToast(`Application submitted to ${university}`, 'success');
    return true;
  };
  const updateEducation = (id, patch) => {
    setData(prev => ({ ...prev, education: prev.education.map(e => e.id === id ? { ...e, ...patch } : e) }));
    showToast('Application updated', 'success');
  };
  const deleteEducation = (id) => {
    setData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));
    showToast('Application removed', 'info');
  };

  const deleteService = (id) => {
    setData(prev => ({ ...prev, services: prev.services.filter(s => s.id !== id) }));
    showToast('Service removed', 'info');
  };

  // ---- Profile ----
  const saveProfile = (patch) => {
    setData(prev => ({ ...prev, user: { ...prev.user, ...patch } }));
    showToast('Profile updated', 'success');
  };
  const setAvatar = (avatar) => {
    setData(prev => ({ ...prev, user: { ...prev.user, avatar } }));
  };

  // ---- Transactions filters (kept local to Finance page, exposed helper) ----
  const value = {
    data, setData,
    toasts, showToast, dismissToast,
    selectedBank, setSelectedBank,
    currentCardIndex, setCurrentCardIndex,
    addDocument, updateDocument, deleteDocument,
    addAccount,
    previewFx, exchangeCurrency,
    addSub, toggleSub, deleteSub,
    buyAirtime, buyElectricity, buyVoucher, payAccount, addFunds,
    bookFlight, deleteTrip, bookAccommodation, deleteBooking,
    listHousing, updateHousing, deleteHousing, searchHousing,
    postJob, updateWork, deleteWork, findGig,
    applyUniversity, updateEducation, deleteEducation,
    deleteService,
    saveProfile, setAvatar
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
