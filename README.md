# defi-scanner
# 🔍 DeFi Scanner — Advanced Risk & Builder Analyzer  

**DeFi Scanner** is a next-generation decentralized finance (DeFi) analytics dashboard built for the **Base** network.  
It provides **real-time risk insights**, **contract vulnerability scanning**, and **builder leaderboard integration** via **Reown AppKit (WalletConnect)**.  

By connecting your wallet, you can view and monitor your on-chain positions, token safety scores, and builder rewards — all from a single elegant interface.  

---

## 🚀 Key Features  

### 🧭 Risk Dashboard  
At-a-glance overview of your portfolio’s overall health with a dynamic **risk score**, **liquidation alerts**, and **real-time wallet metrics**.

### 💼 Position Monitoring  
View your **lending and borrowing positions**, with health factor tracking, collateral ratios, and liquidation thresholds.

### 🪙 Token Analyzer  
Input any token contract address to instantly analyze potential **rug pull risks**, liquidity lock status, and holder distribution.

### 🔒 Smart Contract Scanner  
Check any smart contract for **audit history**, **verification status**, and possible **security vulnerabilities** using on-chain data.

### 🔔 Risk Alerts  
Automatically get notified when risk levels change for your tracked assets or protocols.

### 🧰 Builder Leaderboard Integration  
Integrated directly with **Reown Builder API**, displaying your **Builder Score**, **global rank**, and **WalletConnect x Base reward eligibility**.

### 🔗 Seamless Wallet Integration  
Powered by **Reown AppKit (@reown/appkit)** and **Wagmi + Viem**, DeFi Scanner securely connects with your favorite wallets using **WalletConnect v2**.

---

## 🛠️ Built With  

| Category | Technology |
|-----------|-------------|
| **Frontend Framework** | React + Vite |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **UI Library** | shadcn/ui |
| **Blockchain Interaction** | Wagmi & Viem |
| **Wallet Connectivity** | Reown AppKit (WalletConnect) |
| **Charting** | Recharts |
| **Deployment** | Vercel Cloud |

---

## ⚙️ Getting Started  

### ✅ Prerequisites  
Make sure you have the following installed:  
- **Node.js** (v18 or later recommended)  
- **npm** (comes with Node.js)

---

### 🧩 Installation & Setup  

1. **Clone the repository**  
   ```bash
   git clone https://github.com/mumair738/defi-scanner.git
   cd defi-scanner


Install dependencies

npm install


Set up environment variables
Create a .env file in the project root:

VITE_REOWN_PROJECT_ID=
VITE_REOWN_API_URL=https://api.reown.com/v1
VITE_ETHERSCAN_API_KEY=your_optional_etherscan_key


Run the development server

npm run dev
