# Web3 Pay & FasalIQ Architecture - Run Instructions

Welcome to the modular execution environment for the project! The architecture has been split into dedicated modular services to prevent testnet lag and ensure a clean separation of concerns.

## 📂 Project Structure

- **`frontend/`**: The modern Vite + React UI. Handles Privy Authentication, state management, and user views.
- **`wallet-backend/`** (Port 3000): The core engine. It manages PostgreSQL, JWT generation, Fiat-to-Crypto exchange logic, and serves as the gateway proxy.
- **`blockchain-worker/`** (Port 4000): The isolated UGF execution intercept bridge. It performs gasless transaction signing and network settlements completely independently from the main web server.

---

## 🚀 How to Run the Complete Stack Locally

You can run the entire environment (Frontend + Wallet Backend + Blockchain Worker) concurrently using a single command from this root directory:

```bash
# 1. Install root dependencies (for concurrently)
npm install

# 2. Start the entire application suite at once!
npm run start
```

### Alternatively (Running Services Manually in Separate Terminals):

**Terminal 1 (Wallet Backend - Core Engine):**
```bash
cd wallet-backend
npm install
npm start
```
*(Runs on http://localhost:3000)*

**Terminal 2 (Blockchain Worker - UGF Gasless Engine):**
```bash
cd blockchain-worker
npm install
npm start
```
*(Runs on http://localhost:4000)*

**Terminal 3 (Frontend - Web3 Pay UI):**
```bash
cd frontend
npm install
npm run dev
```
*(Runs on http://localhost:5173)*

---

## 🧪 Testing the Engine

1. Open your browser to **http://localhost:3000** to use the FasalIQ Integrated Wallet Tester Panel.
2. Click **Connect MetaMask** to link your injected browser wallet.
3. Click **Secure Login** to generate a challenge and sign it, returning your JWT token.
4. Set your fiat amount and click **Execute Gasless UGF Transaction** to watch Port 3000 validate the API format and automatically trigger Port 4000 to process the live block on Base Sepolia!

## 🔐 Notes on Git and API Keys
We have explicitly configured the `.gitignore` to prevent any `.env` files across the entire workspace from being accidentally pushed. **Never commit your database passwords or UGF operator private keys to GitHub.** Each teammate should create their own `.env` files based on `.env.example` in their local repositories.
