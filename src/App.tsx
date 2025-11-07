import React from "react";
import { WagmiConfig, createConfig, http } from "wagmi";
import { base } from "wagmi/chains";
import { createAppKit } from "@reown/appkit";
import { Route, Routes, NavLink } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Positions from "./pages/Positions";
import TokenAnalyzer from "./pages/TokenAnalyzer";
import ContractScanner from "./pages/ContractScanner";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

// ✅ Wagmi config for Base
const config = createConfig({
  chains: [base],
  transports: {
    [base.id]: http("https://mainnet.base.org"),
  },
});

// ✅ Initialize Reown AppKit — official structure
createAppKit({
  projectId: "c092d36d61a6487965eff5675a6fb8f5",
  networks: [base],
  metadata: {
    name: "DeFi Scanner",
    description: "DeFi risk and builder analyzer",
    url: "https://defi-scanner.vercel.app",
    icons: ["https://walletconnect.com/walletconnect-logo.png"],
  },
  features: {
    email: false, // optional login via email
    socials: ["farcaster", "google"], // optional: show social logins
  },
  themeVariables: {
    "--w3m-accent": "#00b3ff",
  },
});

function Sidebar() {
  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/positions", label: "Positions" },
    { to: "/token-analyzer", label: "Token Analyzer" },
    { to: "/contract-scanner", label: "Contract Scanner" },
    { to: "/alerts", label: "Alerts" },
    { to: "/settings", label: "Settings" },
  ];
  return (
    <div className="w-64 h-screen bg-surface p-5 flex flex-col gap-4 fixed">
      <h1 className="text-2xl font-bold text-primary mb-4">DeFi Scanner</h1>
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            `p-2 rounded-lg transition ${
              isActive ? "bg-primary text-black" : "hover:bg-[#1f2937]"
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}

      {/* ✅ WalletConnect Button */}
      <div className="mt-auto pt-6">
        <w3m-button />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <WagmiConfig config={config}>
      <div className="flex">
        <Sidebar />
        <div className="ml-64 flex-1 p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/token-analyzer" element={<TokenAnalyzer />} />
            <Route path="/contract-scanner" element={<ContractScanner />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </WagmiConfig>
  );
}