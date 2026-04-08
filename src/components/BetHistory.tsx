import type { BetType } from "@/types/BetType";
import { Button } from "./ui/button";

interface BetHistoryProps {
  history: BetType[];
  onClear: () => void;
}

export const BetHistory = ({ history, onClear }: BetHistoryProps) => {
  return (
    <div className="h-5/12 border-4 rounded-2xl p-6 flex flex-col justify-center items-center">
      {history.length > 0 ? (
        <>
          <div>
            <h3>Останні ставки</h3>
            <Button onClick={onClear}>Очистити</Button>
          </div>
          {history.map((bet) => (
            <div key={bet.id} className="border-t mt-2 pt-2">
              <p>Гра: {bet.gameType}</p>
              <p>Сума: {bet.amount}</p>
              <p>Коефіцієнт: {bet.coefficient}</p>
              <p>Виграш: {bet.potentialWin.toFixed(2)}</p>
              <p>Прибуток: {bet.profit.toFixed(2)}</p>
            </div>
          ))}
        </>
      ) : (
        <p>Історія порожня</p>
      )}
    </div>
  );
};
