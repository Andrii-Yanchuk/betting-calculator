import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetType } from "@/types/BetType";

export const BetHistoryItem = ({ bet }: { bet: BetType }) => {
  const game =
    GAME_TYPES.find((g) => g.value === bet.gameType)?.label || "Невідомо";
  return (
    <div className="flex justify-between items-center p-3 rounded-xl gap-6">
      <div>
        <p className="font-medium">{game}</p>
        <p className="text-sm text-muted-foreground">
          {bet.amount} × {bet.coefficient}
        </p>
      </div>

      <div className="text-right">
        <p className="font-semibold">{bet.potentialWin.toFixed(0)} грн</p>
        <p className="text-green-500 text-sm">+{bet.profit.toFixed(0)}</p>
      </div>
    </div>
  );
};
