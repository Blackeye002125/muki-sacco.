/**
 * ---------------------------------------------------------------------------
 * API CLIENT STUB
 * ---------------------------------------------------------------------------
 * Every screen talks to the backend through this module only, so wiring the
 * real Node.js / Django / Laravel API later is a single-file change.
 *
 * 1. Set VITE_API_BASE_URL in your .env file.
 * 2. Replace each `mock(...)` call with `request(...)`.
 * 3. Keep the return shapes identical to `src/data/mock.js`.
 * ---------------------------------------------------------------------------
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

/** Thin fetch wrapper with auth header + JSON handling. */
export async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json()).message || res.statusText);
  return res.json();
}

/* ----------------------------- AUTH ------------------------------------- */
/** POST /auth/login  { memberNo | phone, pin } → { token, member } */
export const login = async (identifier, pin) => {
  // return request('/auth/login', { method: 'POST', body: { identifier, pin } });
  await wait(700);
  return { ok: true, message: 'OTP sent to your registered phone' };
};

/** POST /auth/otp/verify  { otp } → { token } */
export const verifyOtp = async (otp) => {
  // return request('/auth/otp/verify', { method: 'POST', body: { otp } });
  await wait(700);
  return { ok: otp.length === 6 };
};

/* ---------------------------- MEMBER ------------------------------------ */
/** POST /members/register  (multipart/form-data for KYC documents) */
export const registerMember = async (payload) => {
  // const form = new FormData(); ...append files + JSON fields
  // return request('/members/register', { method: 'POST', body: form });
  await wait(900);
  return { ok: true, memberNo: 'MKI-004512' };
};

/* ---------------------------- M-PESA ------------------------------------ */
/**
 * POST /mpesa/stk-push  { phone, amount, accountRef, destination }
 * Backend calls Safaricom Daraja:
 *   POST https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest
 *   BusinessShortCode: 469988, TransactionType: CustomerPayBillOnline
 *   AccountReference: <member account no>, CallBackURL: <your /mpesa/callback>
 */
export const initiateStkPush = async ({ phone, amount, destination }) => {
  // return request('/mpesa/stk-push', { method: 'POST', body: { phone, amount, destination } });
  await wait(1400);
  return {
    ok: true,
    checkoutRequestId: `ws_CO_${Date.now()}`,
    merchantRequestId: 'MKI-' + Math.floor(Math.random() * 900000 + 100000),
  };
};

/** GET /mpesa/status/:checkoutRequestId → { status: 'success'|'pending'|'failed' } */
export const pollStkStatus = async () => {
  await wait(1200);
  return { status: 'success' };
};

/* ---------------------------- LOANS ------------------------------------- */
/** POST /loans/applications */
export const submitLoanApplication = async (payload) => {
  // return request('/loans/applications', { method: 'POST', body: payload });
  await wait(1000);
  return { ok: true, applicationId: 'APP-' + Math.floor(Math.random() * 90000 + 10000) };
};

/** POST /loans/guarantors/request  { memberNos: [] } → sends SMS via Africa's Talking */
export const requestGuarantors = async (memberNos) => {
  // return request('/loans/guarantors/request', { method: 'POST', body: { memberNos } });
  await wait(800);
  return { ok: true, requested: memberNos.length };
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
