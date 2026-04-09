import { GAME_TYPES } from "@/constants/gameTypes";
import type { BetType } from "@/types/BetType";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CustomTooltip } from "./CustomTooltip";

export function Chart({ history }: { history: BetType[] }) {
  const chartData = [...history].reverse().map((item, index) => ({
    ...item,
    index,
  }));
  const gameLabelMap = GAME_TYPES.reduce(
    (acc, game) => {
      acc[game.value] = game.label;
      return acc;
    },
    {} as Record<string, string>,
  );

  return (
    <div className="rounded-2xl border-4 p-4 text-left sm:p-6">
      <p className="mb-4 font-semibold">Прибуток по ставках</p>

      <div className="h-64 w-full min-w-0 min-h-0 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 8, right: 12, left: -20, bottom: 8 }}
          >
            <defs>
              <linearGradient id="fillProfit" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--primary)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--primary)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#444" />

            <XAxis
              dataKey="gameType"
              stroke="#aaa"
              tick={{ fontSize: 12 }}
              minTickGap={24}
              tickFormatter={(_, index) => {
                const item = chartData[index];
                return item ? gameLabelMap[item.gameType] || item.gameType : "";
              }}
            />

            <YAxis stroke="#aaa" tick={{ fontSize: 12 }} width={44} />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="profit"
              stroke="var(--primary)"
              fill="url(#fillProfit)"
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
