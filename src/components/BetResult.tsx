import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetCalculation } from "@/hooks/useBetCalculator";

type Props = {
  result: BetCalculation | null;
  gameType?: string;
};

export function BetResult({ result, gameType }: Props) {
  const game =
    GAME_TYPES.find((g) => g.value === gameType)?.label || "Невідомо";

  return (
    <div className="h-5/12 border-4 rounded-2xl p-6 flex flex-col justify-center items-center">
      {result ? (
        <>
          <p>Виграш: {result?.win.toFixed(2)}</p>
          <p>Прибуток: {result?.profit.toFixed(2)}</p>
          <p>Гра: {game}</p>
        </>
      ) : (
        <p>Введіть дані для розрахунку</p>
      )}
    </div>
  );
}
