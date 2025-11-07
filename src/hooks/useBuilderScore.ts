import { useEffect, useState } from "react";
import axios from "axios";

interface BuilderData {
  address: string;
  score: number;
  rank: number;
}

export function useBuilderScore(address?: string) {
  const [builder, setBuilder] = useState<BuilderData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!address) return;
    const fetchScore = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_REOWN_API_URL}/builders/${address}`,
          {
            headers: {
              "x-project-id": import.meta.env.VITE_REOWN_PROJECT_ID,
            },
          }
        );
        setBuilder(res.data);
      } catch (err: any) {
        setError("Unable to fetch builder score");
      } finally {
        setLoading(false);
      }
    };
    fetchScore();
  }, [address]);

  return { builder, loading, error };
}