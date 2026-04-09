import type { BetType } from "@/types/BetType";
import { Button } from "./ui/button";
import { BetHistoryItem } from "./BetHistoryItem";

interface BetHistoryProps {
  history: BetType[];
  onClear: () => void;
}

export const BetHistory = ({ history, onClear }: BetHistoryProps) => {
  return (
    <div className="min-h-5/12 border-4 rounded-2xl p-6 flex flex-col justify-center items-center">
      {history.length > 0 ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold mr-6">Останні ставки</h3>
            <Button onClick={onClear}>Очистити</Button>
          </div>
          {history.map((bet) => (
            <BetHistoryItem key={bet.id} bet={bet} />
          ))}
        </>
      ) : (
        <p>Історія порожня</p>
      )}
    </div>
  );
};
