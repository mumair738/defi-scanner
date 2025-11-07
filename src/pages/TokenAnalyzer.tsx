import { useState } from "react";

export default function TokenAnalyzer() {
  const [address, setAddress] = useState("");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Token Analyzer</h1>
      <input
        type="text"
        placeholder="Enter token contract address"
        className="p-2 rounded text-black"
        onChange={(e) => setAddress(e.target.value)}
      />
      <button className="ml-2 bg-primary text-black px-4 py-2 rounded">
        Analyze
      </button>
      {address && (
        <p className="mt-4">
          (Mock) Analyzing contract <b>{address}</b>...
        </p>
      )}
    </div>
  );
}