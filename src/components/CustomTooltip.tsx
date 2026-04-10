import type { BetType } from "@/types/BetType";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

type CustomTooltipProps = {
  active?: boolean;
  payload?: Array<{ name: NameType; value: ValueType; payload: BetType }>;
};

export const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-zinc-900 text-white p-3 rounded-lg shadow-lg text-sm">
      <p>Ставка: {data.amount} грн</p>
      <p>Коефіцієнт: {data.coefficient}</p>
      <p>Виграш: {data.potentialWin.toFixed(2)} грн</p>
      <p>Прибуток: {data.profit.toFixed(2)} грн</p>
    </div>
  );
};
