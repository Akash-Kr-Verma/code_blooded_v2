/**
 * api.js — Authenticated API client
 * Auto-attaches Authorization header, handles token expiry + refresh.
 */

const BASE_URL = import.meta.env.VITE_API_URL || '';

// ─── Token storage ──────────────────────────────────────────────────────────
const KEYS = {
  access:  'w3p_access_token',
  refresh: 'w3p_refresh_token',
  user:    'w3p_user',
};

export const storage = {
  getAccess:    () => localStorage.getItem(KEYS.access),
  getRefresh:   () => localStorage.getItem(KEYS.refresh),
  getUser:      () => { try { return JSON.parse(localStorage.getItem(KEYS.user)); } catch { return null; } },
  setTokens:    (access, refresh) => {
    localStorage.setItem(KEYS.access,  access);
    localStorage.setItem(KEYS.refresh, refresh);
  },
  setUser:      (user) => localStorage.setItem(KEYS.user, JSON.stringify(user)),
  clear:        () => { KEYS && Object.values(KEYS).forEach(k => localStorage.removeItem(k)); },
};

// ─── Core fetch wrapper ─────────────────────────────────────────────────────
let isRefreshing = false;
let refreshQueue = [];

async function attemptTokenRefresh() {
  const refreshToken = storage.getRefresh();
  if (!refreshToken) throw new Error('No refresh token');

  const res  = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ refresh_token: refreshToken }),
  });
  const data = await res.json();

  if (!res.ok || data.status !== 'success') throw new Error('Refresh failed');

  storage.setTokens(data.data.access_token, data.data.refresh_token);
  return data.data.access_token;
}

export async function apiFetch(path, options = {}) {
  const url     = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = storage.getAccess();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let response = await fetch(url, { ...options, headers });

  // Auto-refresh on 401 TOKEN_EXPIRED
  if (response.status === 401) {
    const body = await response.clone().json().catch(() => ({}));
    if (body.code === 'TOKEN_EXPIRED') {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const newToken = await attemptTokenRefresh();
          isRefreshing   = false;
          refreshQueue.forEach(cb => cb(newToken));
          refreshQueue = [];
          headers['Authorization'] = `Bearer ${newToken}`;
          response = await fetch(url, { ...options, headers });
        } catch (e) {
          isRefreshing = false;
          refreshQueue.forEach(cb => cb(null));
          refreshQueue = [];
          storage.clear();
          window.location.href = '/'; // Force re-login
          throw e;
        }
      } else {
        // Queue the request until refresh completes
        const retryToken = await new Promise((resolve) => refreshQueue.push(resolve));
        if (!retryToken) throw new Error('Session expired');
        headers['Authorization'] = `Bearer ${retryToken}`;
        response = await fetch(url, { ...options, headers });
      }
    }
  }

  return response;
}

// ─── Named API methods ──────────────────────────────────────────────────────
export const api = {
  /** Sync Privy login with our backend, returns { access_token, refresh_token, user } */
  privySync: async (privy_token, privy_user) => {
    const res  = await apiFetch('/api/auth/privy-sync', {
      method: 'POST',
      body:   JSON.stringify({ privy_token, privy_user }),
    });
    return res.json();
  },

  web3Login: async (walletAddress) => {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ walletAddress })
    });
    return res.json();
  },

  web3Signup: async (walletAddress, email) => {
    const res = await apiFetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ walletAddress, email })
    });
    return res.json();
  },

  web3Verify: async (walletAddress, signature) => {
    const res = await apiFetch('/api/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ walletAddress, signature })
    });
    return res.json();
  },

  /** Fetch current user profile (requires auth) */
  getMe: async () => {
    const res = await apiFetch('/api/auth/me');
    return res.json();
  },

  /** Update current user profile */
  updateMe: async (data) => {
    const res = await apiFetch('/api/auth/me', {
      method: 'PUT',
      body:   JSON.stringify(data),
    });
    return res.json();
  },

  /** Logout — invalidates tokens on backend */
  logout: async (refreshToken) => {
    const res = await apiFetch('/api/auth/logout', {
      method: 'POST',
      body:   JSON.stringify({ refresh_token: refreshToken }),
    });
    return res.json();
  },

  /** Get wallet balances */
  getBalances: async (address) => {
    const res = await apiFetch(`/api/wallet/balance?address=${address}`);
    return res.json();
  },

  /** Get transaction history */
  getHistory: async (address) => {
    const res = await apiFetch(`/api/transactions/history?address=${address}`);
    return res.json();
  },
};
