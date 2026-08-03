export const initialData = {
  user: {
    name: 'Katlego Mj', email: 'katlego@martuor.co.za', phone: '+27 64 944 7262',
    bio: 'Proudly Mzansi · Building a life across borders with Martuor', avatar: 'KM'
  },
  balance: { total: 24850, currencies: { ZAR: 24850, USD: 18, EUR: 44, GBP: 5, AUD: 124 } },
  cards: [
    { id: 1, bank: 'fnb', typeLabel: 'Cheque', number: '4589', balance: 12450, currency: 'ZAR', holder: 'KJ MORWAMOHUBE', expiry: '12/29' },
    { id: 2, bank: 'capitec', typeLabel: 'Savings', number: '7821', balance: 8400, currency: 'ZAR', holder: 'KJ MORWAMOHUBE', expiry: '06/27' },
    { id: 3, bank: 'discovery', typeLabel: 'Credit', number: '3345', balance: 4000, currency: 'ZAR', holder: 'KJ MORWAMOHUBE', expiry: '09/31' }
  ],
  subscriptions: [
    { id: 1, name: 'Netflix', category: 'Streaming', cost: 199, cycle: 'Monthly', status: 'active', next: '14 Jul 2026' },
    { id: 2, name: 'DStv Premium', category: 'TV', cost: 929, cycle: 'Monthly', status: 'active', next: '01 Jul 2026' },
    { id: 3, name: 'Spotify Premium', category: 'Music', cost: 74.99, cycle: 'Monthly', status: 'active', next: '20 Jul 2026' },
    { id: 4, name: 'Showmax', category: 'Streaming', cost: 99, cycle: 'Monthly', status: 'paused', next: '—' }
  ],
  documents: [
    { id: 1, type: 'Passport', title: 'SA Passport', ref: 'PS739203', status: 'verified', expiry: '2028-01-15', date: '12 Jan 2026' },
    { id: 2, type: 'South African ID', title: 'SA Smart ID Card', ref: '01110456', status: 'verified', expiry: '2030-03-01', date: '3 Mar 2026' },
    { id: 3, type: 'Academic certificate', title: 'Dip Computer Networking', ref: 'CUT-2026', status: 'pending', expiry: '', date: '15 Apr 2026' },
    { id: 4, type: 'Employment letter', title: 'Work history', ref: 'EMP-2025', status: 'pending', expiry: '', date: '20 May 2026' },
    { id: 5, type: 'Visa', title: 'UK Ancestry Visa', ref: 'VISA-2026-01', status: 'verified', expiry: '2031-02-10', date: '10 Feb 2026' }
  ],
  trips: [
    { id: 1, from: 'Cape Town (CPT)', to: 'Dubai (DXB)', airline: 'Emirates', flight: 'EK002', date: '14 Jun 2026', time: '09:30', gate: 'B24', status: 'confirmed', price: 8500 },
    { id: 2, from: 'Dubai (DXB)', to: 'Singapore (SIN)', airline: 'Singapore Airlines', flight: 'SQ321', date: '20 Jun 2026', time: '22:15', gate: 'C12', status: 'confirmed', price: 12000 }
  ],
  bookings: [
    { id: 1, type: 'Hotel', title: 'Marina Bay Sands', location: 'Singapore', dates: '20-23 Jun 2026', status: 'active' },
    { id: 2, type: 'Transfer', title: 'Airport transfer', location: 'Dubai', dates: '14 Jun 2026 · 08:00', status: 'active' }
  ],
  housing: [
    { id: 1, type: 'Apartment', location: 'Sea Point, Cape Town', price: 12000, currency: 'ZAR', beds: 2, baths: 1, size: '85m²', status: 'current', moveIn: '1 Jul 2026', description: 'Beautiful 2 bed apartment in Sea Point with mountain and sea views.' },
    { id: 2, type: 'Studio', location: 'Kreuzberg, Berlin', price: 890, currency: 'EUR', beds: 1, baths: 1, size: '40m²', status: 'saved', moveIn: 'Available now', description: 'Modern studio in vibrant Kreuzberg with full kitchen and balcony.' }
  ],
  work: [
    { id: 1, title: 'UX Designer', company: 'TechCorp SA', rate: 'R850/hr', location: 'Remote', status: 'active', due: '20 Jun 2026', progress: 60 },
    { id: 2, title: 'Cleaner needed', company: 'Private client', rate: 'R250/hr', location: 'Cape Town', status: 'open', posted: '2 days ago' },
    { id: 3, title: 'English tutor', company: 'Family', rate: 'R400/hr', location: 'Singapore', status: 'open', posted: '5 days ago' }
  ],
  education: [
    { id: 1, university: 'University of Pretoria', program: 'Bsc Computer Science', status: 'rejected', date: '2027 intake' },
    { id: 2, university: 'Stellenbosch University', program: 'Bsc Information Technology', status: 'pending', date: '2027 intake' },
    { id: 3, university: 'Central University of Technology', program: 'Adv Computer Netorking', status: 'accepted', date: '2027 intake' }
  ],
  services: [
    { id: 1, title: '50% off · The Gourmet Kitchen', category: 'Dining', location: 'Cape Town', details: 'Tonight · 2 seats left · 19:30', status: 'live' },
    { id: 2, title: 'Jazz night · Blue Note', category: 'Events', location: 'Singapore', details: '22 Jun · $45 · Limited seats', status: 'upcoming' },
    { id: 3, title: '20% off · partner stores', category: 'Shopping', location: 'National', details: 'This weekend · Code: MARTUOR20', status: 'reward' }
  ],
  ecosystem: [
    { id: 1, title: 'Government services', description: 'eHome Affairs, SARS filing, and official records digitally.', status: 'available' },
    { id: 2, title: 'Business marketplace', description: 'Partner services, discounts, and local Mzansi businesses.', status: 'live' },
    { id: 3, title: 'Unified data system', description: 'One login, one profile, across every service.', status: 'connected' }
  ],
  transactions: [
    { id: 1, type: 'food', description: 'Shoprite · Middstand Mall', date: '25 May 2026', amount: -3500, status: 'completed', category: 'Food' },
    { id: 2, type: 'flight', description: 'Flight · CPT → DXB', date: '12 Jun 2026', amount: -8500, status: 'completed', category: 'Travel' },
    { id: 3, type: 'food', description: 'Woolies · Lorch Logan WF Mall', date: '12 Jun 2026', amount: -545, status: 'completed', category: 'Food' },
    { id: 4, type: 'work', description: 'Freelance payment · Prosp.Here', date: '10 Jun 2026', amount: 15000, status: 'received', category: 'Income' },
    { id: 5, type: 'housing', description: 'Rent deposit · Sea Point', date: '5 Jun 2026', amount: -12000, status: 'pending', category: 'Housing' },
    { id: 6, type: 'reward', description: 'Dining rewards cashback', date: '3 Jun 2026', amount: 350, status: 'completed', category: 'Rewards' },
    { id: 7, type: 'transfer', description: 'Transfer to savings', date: '1 Jun 2026', amount: -5000, status: 'completed', category: 'Transfer' },
    { id: 8, type: 'bank', description: 'Bank deposit · FNB', date: '28 May 2026', amount: 25000, status: 'completed', category: 'Banking' },
    { id: 9, type: 'bank', description: 'Bank withdrawal · Standard Bank', date: '25 May 2026', amount: -3500, status: 'completed', category: 'Banking' }
  ],
  nextId: { document: 6, trip: 3, booking: 3, housing: 3, work: 4, education: 3, service: 4, transaction: 8, card: 4, sub: 5 }
};
