import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, storage } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // ─── Rehydrate stored session on mount ──────────────────────────────────
  useEffect(() => {
    const storedUser = storage.getUser();
    const token = storage.getAccess();

    if (storedUser && token) {
      setUser(storedUser);
      api.getMe()
        .then(res => {
          if (res.status === 'success') {
            setUser(res.data);
            storage.setUser(res.data);
          } else {
            storage.clear();
            setUser(null);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // ─── Custom MetaMask Login Flow ──────────────────────────────────────────
  const loginWithMetaMask = useCallback(async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask to use this application.");
        return;
      }
      setSyncing(true);

      // 1. Connect Wallet
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const walletAddress = accounts[0];

      // 2. Request Nonce (or Signup if unregistered)
      let nonceMessage = "";
      try {
        const loginRes = await api.web3Login(walletAddress);
        if (loginRes.message && loginRes.message.startsWith("Login nonce:")) {
          nonceMessage = loginRes.message;
        } else if (loginRes.message === "User profile does not exist.") {
          // Wallet is not registered yet, trigger signup automatically
          const signupRes = await api.web3Signup(walletAddress, `${walletAddress.substring(0, 8).toLowerCase()}@web3pay.com`);
          if (signupRes.nonce && signupRes.nonce.startsWith("Login nonce:")) {
            nonceMessage = signupRes.nonce;
          } else {
            throw new Error(signupRes.message || "Signup failed to return a valid challenge nonce.");
          }
        } else {
          throw new Error(loginRes.message || "Login failed to return a valid challenge nonce.");
        }
      } catch (e) {
        throw new Error(e.message || "Unable to establish secure connection challenge.");
      }

      // 3. Sign Nonce
      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [nonceMessage, walletAddress]
      });

      // 4. Verify Signature
      const verifyRes = await api.web3Verify(walletAddress, signature);
      if (verifyRes.token) {
        // Map the single token to our dual-token system (or backend needs to be updated to send refresh_token too)
        // Since backend verify gives just 'token', we store it for both to stay compatible with api.js
        storage.setTokens(verifyRes.token, verifyRes.token);
        
        // Fetch full user profile
        const meRes = await api.getMe();
        if (meRes.status === 'success') {
           storage.setUser(meRes.data);
           setUser(meRes.data);
           console.log("Securely connected!");
        } else {
           throw new Error("Failed to load user profile");
        }
      } else {
        throw new Error(verifyRes.message || "Verification failed");
      }
    } catch (err) {
      console.error('[METAMASK LOGIN ERROR]', err);
      alert(err.message || "Failed to connect wallet");
    } finally {
      setSyncing(false);
    }
  }, []);

  const updateUser = useCallback((patch) => {
    setUser(prev => {
      const updated = { ...prev, ...patch };
      storage.setUser(updated);
      return updated;
    });
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout(storage.getRefresh());
    } catch {}
    storage.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, syncing, loginWithMetaMask, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
