import type { BetType } from "@/types/BetType";
import { Button } from "./ui/button";
import { BetHistoryItem } from "./BetHistoryItem";

interface BetHistoryProps {
  history: BetType[];
  onClear: () => void;
}

export const BetHistory = ({ history, onClear }: BetHistoryProps) => {
  return (
    <div className="flex min-h-48 flex-col rounded-2xl border-4 p-4 text-left sm:min-h-56 sm:p-6">
      {history.length > 0 ? (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold">Останні ставки</h3>
            <Button onClick={onClear} className="w-full sm:w-auto">
              Очистити
            </Button>
          </div>
          <div className="space-y-2 mx-auto w-full xl:max-w-100">
            {history.map((bet) => (
              <BetHistoryItem key={bet.id} bet={bet} />
            ))}
          </div>
        </>
      ) : (
        <p className="my-auto text-center">Історія порожня</p>
      )}
    </div>
  );
};
