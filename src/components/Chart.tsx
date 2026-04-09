import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetType } from "@/types/BetType";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CustomTooltip } from "./CustomTooltip";

export function Chart({ history }: { history: BetType[] }) {
  const chartData = [...history].reverse().map((item, index) => ({
    ...item,
    index, // unique key per point
  }));
  const gameLabelMap = GAME_TYPES.reduce(
    (acc, game) => {
      acc[game.value] = game.label;
      return acc;
    },
    {} as Record<string, string>,
  );

  return (
    <div className="w-full max-w-2xl">
      <p className="mb-4 font-semibold">Прибуток по ставках</p>

      <AreaChart width={600} height={300} data={chartData}>
        <defs>
          <linearGradient id="fillProfit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.1} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" stroke="#444" />

        {/* 👇 показує ігри */}
        <XAxis
          dataKey="gameType"
          stroke="#aaa"
          tickFormatter={(_, index) => {
            const item = chartData[index];
            return item ? gameLabelMap[item.gameType] || item.gameType : "";
          }}
          interval={0}
          padding={{ left: 0, right: 60 }}
        />

        <YAxis stroke="#aaa" />

        <Tooltip content={<CustomTooltip />} />

        <Area
          type="monotone"
          dataKey="profit"
          stroke="var(--primary)"
          fill="url(#fillProfit)"
          dot={{ r: 6 }}
          activeDot={{ r: 6 }}
        />
      </AreaChart>
    </div>
  );
}
