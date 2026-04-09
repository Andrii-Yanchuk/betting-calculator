import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { GAME_TYPES } from "../constants/gameTypes";
import type { BetFormData } from "@/types/BetFormData";
import type { ErrorType } from "@/types/ErrorType";

interface Props {
  formData: BetFormData;
  onChange: (field: keyof BetFormData, value: string) => void;
  onSubmit: (e: React.SubmitEvent) => void;
  errors?: ErrorType;
}

export const BetForm = ({ formData, onChange, onSubmit, errors }: Props) => {
  return (
    <form
      onSubmit={onSubmit}
      className="border-4 rounded-2xl p-6 flex flex-col justify-between"
    >
      {/* Сума ставки */}
      <div>
        <Label className="mb-3">Сума ставки</Label>
        <Input
          className="mb-3"
          name="betAmount"
          type="number"
          value={formData.betAmount}
          onChange={(e) => onChange("betAmount", e.target.value)}
        />

        {errors?.betAmount && (
          <p className="text-red-500 text-sm mt-1">{errors.betAmount}</p>
        )}
      </div>

      {/* Коефіцієнт */}
      <div>
        <Label className="mb-3">Коефіцієнт</Label>
        <Input
          className="mb-3"
          name="coefficient"
          type="number"
          step="0.01"
          value={formData.coefficient}
          onChange={(e) => onChange("coefficient", e.target.value)}
        />

        {errors?.coefficient && (
          <p className="text-red-500 text-sm mt-1">{errors.coefficient}</p>
        )}
      </div>

      {/* Тип гри */}
      <div>
        <Label className="mb-3">Тип гри</Label>

        <Select
          required
          value={formData.gameType}
          onValueChange={(value) => onChange("gameType", value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select game type" />
          </SelectTrigger>

          <SelectContent>
            {GAME_TYPES.map((game) => (
              <SelectItem key={game.value} value={game.value}>
                {game.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {errors?.gameType && (
          <p className="text-red-500 text-sm mt-1">{errors.gameType}</p>
        )}
      </div>
      <Button type="submit" className="mt-4">
        Place Bet
      </Button>
    </form>
  );
};
