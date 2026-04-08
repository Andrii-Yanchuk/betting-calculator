import type { BetType } from "@/types/BetType";

export const BetHistoryItem = ({ bet }: { bet: BetType }) => {
  return (
    <div className="border-t mt-2 pt-2">
      <p>Гра: {bet.gameType}</p>
      <p>Сума: {bet.amount}</p>
      <p>Коефіцієнт: {bet.coefficient}</p>
      <p>Виграш: {bet.potentialWin.toFixed(2)}</p>
      <p>Прибуток: {bet.profit.toFixed(2)}</p>
    </div>
  );
};
