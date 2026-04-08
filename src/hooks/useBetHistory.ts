import type { BetType } from "@/types/BetType";
import { useEffect, useState } from "react";

export const useBetHistory = () => {
  const [history, setHistory] = useState<BetType[]>(() => {
    const saved = localStorage.getItem("betHistory");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("betHistory", JSON.stringify(history));
  }, [history]);

  const addToHistory = (bet: BetType) => {
    setHistory((prev) => [bet, ...prev].slice(0, 5));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return { history, addToHistory, clearHistory };
};
