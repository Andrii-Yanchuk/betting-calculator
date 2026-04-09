import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetCalculation } from "@/hooks/useBetCalculator";

type Props = {
  result: BetCalculation | null;
  gameType?: string;
};

export function BetResult({ result, gameType }: Props) {
  const game = GAME_TYPES.find((g) => g.value === gameType)?.label || "Невідомо";

  return (
    <div className="flex min-h-48 flex-col justify-center rounded-2xl border-4 p-4 text-center sm:min-h-56 sm:p-6">
      {result ? (
        <div className="space-y-2 break-words sm:space-y-3">
          <p>Виграш: {result.win.toFixed(2)}</p>
          <p>Прибуток: {result.profit.toFixed(2)}</p>
          <p>Гра: {game}</p>
        </div>
      ) : (
        <p className="break-words">Введіть дані для розрахунку</p>
      )}
    </div>
  );
}
