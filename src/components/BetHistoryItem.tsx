import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetType } from "@/types/BetType";

export const BetHistoryItem = ({ bet }: { bet: BetType }) => {
  const game =
    GAME_TYPES.find((g) => g.value === bet.gameType)?.label || "Невідомо";

  return (
    <div className="flex justify-between gap-2 rounded-xl border border-border/60 p-3 m-y-auto">
      <div className="min-w-0">
        <p className="font-medium">{game}</p>
        <p className="text-sm text-muted-foreground">
          {bet.amount} × {bet.coefficient}
        </p>
      </div>

      <div className="text-left sm:text-right">
        <p className="font-semibold">{bet.potentialWin.toFixed(0)} грн</p>
        <p className="text-sm text-green-500">+{bet.profit.toFixed(0)}</p>
      </div>
    </div>
  );
};
