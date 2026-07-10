export const BANKS = {
  capitec:      { name: 'Capitec Bank',   short: 'CB',  gradient: 'linear-gradient(135deg,#E0221F,#7E0F0F)' },
  absa:         { name: 'Absa',           short: 'AB',  gradient: 'linear-gradient(135deg,#EE0034,#6E0016)' },
  standardbank: { name: 'Standard Bank',  short: 'SB',  gradient: 'linear-gradient(135deg,#0047AB,#00184A)' },
  fnb:          { name: 'FNB',            short: 'FNB', gradient: 'linear-gradient(135deg,#049B8C,#023F38)' },
  discovery:    { name: 'Discovery Bank', short: 'DB',  gradient: 'linear-gradient(135deg,#232323,#000000)' },
  nedbank:      { name: 'Nedbank',        short: 'ND',  gradient: 'linear-gradient(135deg,#00863E,#013A1A)' }
};

// ZAR value per 1 unit of currency
export const FX_RATES = { ZAR: 1, USD: 18.2, EUR: 19.8, GBP: 23.1, AUD: 12.1 };

export const TX_ICONS = {
  flight: 'plane', work: 'briefcase', housing: 'home', reward: 'gift', transfer: 'repeat',
  funds: 'wallet', bank: 'landmark', airtime: 'smartphone', electricity: 'zap',
  voucher: 'ticket', bill: 'receipt'
};

export function todayStr() {
  return new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function docIcon(type) {
  const icons = {
    'Passport': 'book-marked', 'South African ID': 'id-card', 'Visa': 'stamp',
    'Academic certificate': 'graduation-cap', 'Employment letter': 'file-check', 'Driving licence': 'car-front'
  };
  return icons[type] || 'file';
}

export function housingIcon(type) {
  return { Apartment: 'building-2', House: 'home', Studio: 'palette', Room: 'door-open', Villa: 'castle' }[type] || 'home';
}

export function serviceCatIcon(category) {
  return { Dining: 'utensils', Events: 'music', Shopping: 'shopping-bag' }[category] || 'star';
}

export function ecosystemIcon(title) {
  if (title.includes('Government')) return 'landmark';
  if (title.includes('Business')) return 'store';
  return 'database';
}
