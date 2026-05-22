# Web3 Pay — Gasless Fintech & Utility Billing Portal

Web3 Pay is a gasless, Web3-native payment portal designed to bridge the gap between decentralization and standard fintech experiences. Utilizing the **Universal Gas Framework (UGF)**, Web3 Pay allows users to execute instant on-chain transfers, claim testnet funds, generate merchant payment QR codes, and pay standard domestic utility bills completely gasless.

---

## 🚀 Key Features

* **Gasless On-Chain Transfers**: Sponsoring gas fees for ERC20 transfers (using `TYI_MOCK_USD`) through the Universal Gas Framework (UGF).
* **Social & Email Authentication**: Instant fintech onboarding using **Privy**, paired with a custom JWT passport session synchronized with a PostgreSQL database ledger.
* **On-Chain Faucet (Add Funds)**: Integrated Base Sepolia testnet faucet allowing users to request mock stablecoin drops directly into their MetaMask wallets.
* **Dynamic Analytics Dashboard**: Computes weekly charts, monthly totals, category splits, and daily averages dynamically from live on-chain logs cached in the database.
* **Dynamic Merchant QR Codes**: Personalizes merchant billing QRs using the active logged-in user's wallet address and email.
* **Interactive QR Scanner**: Simulated merchant scanning utility pre-filling payment details and routing instantly to transfer.
* **Base Sepolia Block Explorer Links**: All payments, faucet drops, and bill recharges output a real tx hash linked directly to Basescan.

---

## 🛠️ Hybrid Web3-to-Fiat Architecture

To support compliance and legal regulations in jurisdictions where cryptocurrency is not recognized as legal tender, Web3 Pay utilizes a **Web3-to-Fiat Off-Ramp Gateway** for bill payments:

1. **User Pays stablecoin** (`TYI_MOCK_USD`) on-chain via a gasless sponsored transfer.
2. **Backend Operator receives** the on-chain tokens into the merchant vault.
3. **Fiat Payout Partner** (e.g., Razorpay, Decentro, Cashfree, or Stripe) is triggered instantly via secure API webhook.
4. **Domestic Bank Settlement** is completed in local fiat currency (**INR**) to the utility provider (Airtel, Electricity Board, etc.) via IMPS/UPI.

---

## 📂 Project Structure

```
├── frontend/             # React + Vite + TailwindCSS (Mobile-first Web3 UI)
├── wallet-backend/       # Express.js backend (User ledger, Privy sync, UGF remote actions)
├── blockchain-worker/    # Standalone microservice (ERC20 transfer interception engine)
└── README.md             # Project documentation
```

---

## ⚙️ Environment Configuration

### 1. Backend (`wallet-backend/.env`)
Create a `.env` file in `/wallet-backend`:
```env
PORT=3000
DATABASE_URL=your_postgresql_database_connection_url
JWT_SECRET=your_jwt_signing_key
RPC_BASE_SEPOLIA=https://sepolia.base.org
OPERATOR_PRIVATE_KEY=your_operator_wallet_private_key
```

### 2. Blockchain Worker (`blockchain-worker/.env`)
Create a `.env` file in `/blockchain-worker`:
```env
RPC_BASE_SEPOLIA=https://sepolia.base.org
USER_PRIVATE_KEY=your_user_signing_key
TOKEN_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
```

### 3. Frontend (`frontend/.env`)
Create a `.env` file in `/frontend`:
```env
VITE_PRIVY_APP_ID=your_privy_app_id
VITE_BACKEND_URL=http://localhost:3000
```

---

## 🏃 Run the Application Locally

You can launch the entire stack concurrently using the pre-configured package manager commands from the root directory:

```bash
# 1. Install dependencies across all workspaces
npm install

# 2. Start frontend, backend, and worker concurrently
npm start
```

Once running:
* **Frontend**: `http://localhost:5173`
* **Backend API**: `http://localhost:3000`
* **Worker Service**: `http://localhost:4000`
