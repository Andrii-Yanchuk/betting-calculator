import { useMemo } from "react";
import type { BetFormData } from "@/types/BetFormData";

export type BetCalculation = {
  amount: number;
  coefficient: number;
  win: number;
  potentialWin: number;
  profit: number;
};

export const useBetCalculator = ({
  betAmount,
  coefficient,
}: Pick<BetFormData, "betAmount" | "coefficient">) => {
  return useMemo<BetCalculation | null>(() => {
    const amount = parseFloat(betAmount);
    const coeff = parseFloat(coefficient);

    if (isNaN(amount) || isNaN(coeff) || amount <= 0 || coeff < 1.01)
      return null;

    const win = amount * coeff;

    return {
      amount,
      coefficient: coeff,
      win,
      potentialWin: win,
      profit: win - amount,
    };
  }, [betAmount, coefficient]);
};
