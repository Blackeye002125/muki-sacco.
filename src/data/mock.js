/**
 * ---------------------------------------------------------------------------
 * MOCK DATA — replace every export in this file with API responses.
 * Suggested backend endpoints are noted above each block.
 * ---------------------------------------------------------------------------
 */

/* GET /api/v1/members/me ------------------------------------------------ */
export const member = {
  memberNo: 'MKI-004512',
  name: 'John Kamau',
  firstName: 'John',
  phone: '+254712345678',
  email: 'john.kamau@example.com',
  idNumber: '28471935',
  kraPin: 'A012345678Z',
  branch: 'North Kinangop',
  occupation: 'Dairy Farming',
  joined: '2021-03-14',
  avatarInitials: 'JK',
  kycStatus: 'verified', // verified | pending | rejected
  biometricEnabled: true,
};

/* GET /api/v1/members/me/accounts --------------------------------------- */
export const accounts = {
  fosa: {
    key: 'fosa',
    label: 'FOSA Ordinary Account',
    accountNo: '0110451201',
    balance: 48_750.5,
    available: 46_250.5,
    note: 'Transactional — withdraw anytime',
    accent: 'brand',
  },
  bosa: {
    key: 'bosa',
    label: 'BOSA Deposits',
    accountNo: '0210451201',
    balance: 132_400.0,
    available: 132_400.0,
    note: 'Non-withdrawable — drives your loan multiplier',
    accent: 'navy',
  },
  shares: {
    key: 'shares',
    label: 'Share Capital',
    accountNo: '0310451201',
    balance: 11_500.0,
    minimum: 15_000.0,
    shares: 115,
    shareValue: 100,
    note: '150 shares × Ksh 100 required',
    accent: 'brand',
  },
};

/* GET /api/v1/members/me/accounts/specialized --------------------------- */
export const specializedAccounts = [
  {
    key: 'golden',
    label: 'Golden Account',
    balance: 64_200.0,
    rate: '8.5% p.a.',
    note: 'Fixed-deposit style, 6-month lock',
    icon: 'Sparkles',
  },
  {
    key: 'super-savers',
    label: 'Super Savers',
    balance: 21_800.0,
    rate: '7.0% p.a.',
    note: 'Monthly deposit commitment',
    icon: 'PiggyBank',
  },
  {
    key: 'holiday',
    label: 'Holiday Account',
    balance: 9_450.0,
    rate: '6.0% p.a.',
    note: 'Unlocks 1 Dec – 15 Jan',
    icon: 'Palmtree',
  },
  {
    key: 'junior',
    label: 'MUKI Junior',
    balance: 5_300.0,
    rate: '6.5% p.a.',
    note: 'For members under 18 (guardian-held)',
    icon: 'Baby',
  },
  {
    key: 'inua-dada',
    label: 'Inua Dada',
    balance: 14_750.0,
    rate: '7.5% p.a.',
    note: 'Women-led enterprise savings',
    icon: 'Flower2',
  },
];

/* GET /api/v1/members/me/transactions?limit=20 --------------------------- */
export const transactions = [
  {
    id: 'TXN-9F42A1',
    date: '2026-12-07T09:14:00',
    description: 'Milk Payout — North Kinangop Dairy',
    channel: 'Milk',
    amount: 18_420.0,
    direction: 'in',
    status: 'completed',
  },
  {
    id: 'TXN-9F41C8',
    date: '2026-12-06T17:42:00',
    description: 'M-Pesa Paybill 469988 — FOSA Deposit',
    channel: 'M-Pesa',
    amount: 5_000.0,
    direction: 'in',
    status: 'completed',
  },
  {
    id: 'TXN-9F40B3',
    date: '2026-12-05T11:05:00',
    description: 'Loan Repayment — Biashara Loan #LN-2291',
    channel: 'Loan',
    amount: 7_850.0,
    direction: 'out',
    status: 'completed',
  },
  {
    id: 'TXN-9F3F77',
    date: '2026-12-04T08:30:00',
    description: 'Withdrawal to M-Pesa — 0712 345 678',
    channel: 'M-Pesa',
    amount: 3_000.0,
    direction: 'out',
    status: 'completed',
  },
  {
    id: 'TXN-9F3E12',
    date: '2026-12-03T15:20:00',
    description: 'Share Capital Top-up — 20 shares',
    channel: 'Shares',
    amount: 2_000.0,
    direction: 'in',
    status: 'completed',
  },
  {
    id: 'TXN-9F3D09',
    date: '2026-12-02T10:12:00',
    description: 'Internal Transfer — FOSA → Super Savers',
    channel: 'Transfer',
    amount: 4_000.0,
    direction: 'out',
    status: 'pending',
  },
  {
    id: 'TXN-9F3C55',
    date: '2026-11-30T19:48:00',
    description: 'M-Pesa Paybill 469988 — BOSA Deposit',
    channel: 'M-Pesa',
    amount: 10_000.0,
    direction: 'in',
    status: 'completed',
  },
  {
    id: 'TXN-9F3B21',
    date: '2026-11-28T12:00:00',
    description: 'Loan Repayment — Ng’ombe Dairy Loan #LN-2104',
    channel: 'Loan',
    amount: 12_400.0,
    direction: 'out',
    status: 'overdue',
  },
];

/* GET /api/v1/loans/products -------------------------------------------- */
export const loanProducts = [
  { id: 'e-loan', name: 'E-Loan', multiplier: 3, rate: 12, maxMonths: 24, maxAmount: 300_000, blurb: 'Instant mobile loan, approved in minutes.' },
  { id: 'emergency', name: 'Emergency Loan', multiplier: 3, rate: 12, maxMonths: 12, maxAmount: 150_000, blurb: 'Same-day cover for medical or urgent needs.' },
  { id: 'school-fees', name: 'School Fees Loan', multiplier: 3, rate: 12, maxMonths: 12, maxAmount: 400_000, blurb: 'Termly payouts straight to the school.' },
  { id: 'biashara', name: 'Biashara Loan', multiplier: 5, rate: 14, maxMonths: 36, maxAmount: 1_000_000, blurb: 'Working capital for traders and agri-business.' },
  { id: 'asset-finance', name: 'Asset Finance', multiplier: 4, rate: 13, maxMonths: 48, maxAmount: 2_000_000, blurb: 'Equipment, chaff cutters, water pumps & more.' },
  { id: 'bodaboda', name: 'BodaBoda Loan', multiplier: 4, rate: 13, maxMonths: 24, maxAmount: 350_000, blurb: 'Motorcycle financing with insurance bundled.' },
  { id: 'ngombe-dairy', name: 'Ng’ombe Dairy Loan', multiplier: 4, rate: 11, maxMonths: 36, maxAmount: 600_000, blurb: 'Buy dairy cows — repaid from milk proceeds.' },
];

/* GET /api/v1/members/me/loans ------------------------------------------- */
export const activeLoans = [
  { id: 'LN-2291', product: 'Biashara Loan', principal: 250_000, balance: 96_500, monthly: 7_850, nextDue: '2027-01-05', progress: 61, status: 'active' },
  { id: 'LN-2104', product: 'Ng’ombe Dairy Loan', principal: 180_000, balance: 24_800, monthly: 12_400, nextDue: '2026-12-10', progress: 86, status: 'overdue' },
];

/* POST /api/v1/loans/guarantors/request ---------------------------------- */
export const guarantors = [
  { memberNo: 'MKI-002118', name: 'Mary Wanjiru', status: 'approved' },
  { memberNo: 'MKI-003774', name: 'Peter Njoroge', status: 'pending' },
];

/* GET /api/v1/members/me/savings-goals ---------------------------------- */
export const savingsGoals = [
  { id: 'g1', name: 'Dairy shed expansion', target: 120_000, saved: 68_500, monthly: 5_000, account: 'Super Savers', deadline: '2027-06-30' },
  { id: 'g2', name: 'School fees — Term 1 2027', target: 45_000, saved: 32_000, monthly: 4_000, account: 'Holiday Account', deadline: '2027-01-05' },
  { id: 'g3', name: 'Water pump (asset finance deposit)', target: 30_000, saved: 30_000, monthly: 2_500, account: 'Golden Account', deadline: '2026-11-30' },
  { id: 'g4', name: 'Inua Dada — poultry venture', target: 80_000, saved: 14_750, monthly: 3_000, account: 'Inua Dada', deadline: '2027-09-30' },
];

/* GET /api/v1/members/me/dividends --------------------------------------- */
export const dividends = [
  { year: 2025, rate: 12, amount: 1_380.0, paidOn: '2026-04-18' },
  { year: 2024, rate: 10, amount: 950.0, paidOn: '2025-04-22' },
  { year: 2023, rate: 9, amount: 720.0, paidOn: '2024-04-19' },
];

/* GET /api/v1/members/me/notifications ----------------------------------- */
export const notifications = [
  { id: 'n1', title: 'Guarantor request pending', body: 'Peter Njoroge (MKI-003774) has not yet responded to your Biashara loan request.', time: '2h ago', tone: 'pending' },
  { id: 'n2', title: 'Dividend declared', body: 'FY2025 dividend of 12% on share capital has been posted to your FOSA account.', time: '1d ago', tone: 'success' },
  { id: 'n3', title: 'Loan instalment overdue', body: 'Ksh 12,400 for Ng’ombe Dairy Loan #LN-2104 was due on 10 Dec 2026.', time: '3d ago', tone: 'danger' },
];

/* Static configuration — safe to keep in the frontend --------------------- */
export const SACCO_CONFIG = {
  name: 'Muki Sacco Society Limited',
  paybill: '469988',
  shareCapitalMinimum: 15_000,
  shareValue: 100,
  requiredShares: 150,
  supportPhone: '+254 700 469 988',
  supportEmail: 'support@mukisacco.co.ke',
  branches: ['North Kinangop', 'Engineer', 'Njabini', 'Naivasha', 'Nairobi CBD'],
  occupations: ['Dairy', 'Crop Farming', 'Business', 'Employed', 'BodaBoda', 'Other'],
};
