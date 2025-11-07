import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useBuilderScore } from "../hooks/useBuilderScore";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard() {
  const { address } = useAccount();
  const [riskScore, setRiskScore] = useState<number | null>(null);
  const { builder, loading, error } = useBuilderScore(address);

  useEffect(() => {
    if (address) setRiskScore(Math.floor(Math.random() * 100));
  }, [address]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      {!address && <p>Connect your wallet to view your stats.</p>}

      {address && (
        <>
          <p>Your Wallet: {address}</p>

          <div className="mt-4 grid grid-cols-2 gap-6">
            {/* Risk Score */}
            <div className="bg-surface p-5 rounded-xl">
              <h2 className="text-xl mb-2 font-semibold">Risk Score</h2>
              <p className="text-5xl font-bold text-primary">
                {riskScore ?? "--"}/100
              </p>
              <LineChart
                width={400}
                height={200}
                data={[{ name: "Now", value: riskScore }]}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#00b3ff" />
              </LineChart>
            </div>

            {/* Builder Score */}
            <div className="bg-surface p-5 rounded-xl">
              <h2 className="text-xl mb-2 font-semibold">
                🏗️ Builder Leaderboard
              </h2>

              {loading && <p>Fetching Builder Score...</p>}
              {error && <p className="text-red-400">{error}</p>}

              {builder && (
                <>
                  <p className="text-2xl font-bold text-primary">
                    Score: {builder.score}
                  </p>
                  <p className="mt-2">Rank: #{builder.rank}</p>

                  {builder.score >= 40 ? (
                    <p className="mt-3 text-green-400 font-semibold">
                      ✅ Eligible for WalletConnect Weekly Rewards
                    </p>
                  ) : (
                    <p className="mt-3 text-yellow-400">
                      ⚡ Increase score to 40+ to qualify for rewards
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}