import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/Select/index";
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
      className="flex flex-col gap-5 rounded-2xl border-4 p-4 text-left sm:p-6"
    >
      <div>
        <Label className="mb-2 sm:mb-3">Сума ставки</Label>
        <Input
          className="mb-2 sm:mb-3"
          name="betAmount"
          type="number"
          min={0}
          value={formData.betAmount}
          onChange={(e) => onChange("betAmount", e.target.value)}
        />

        {errors?.betAmount && (
          <p className="mt-1 text-sm text-red-500">{errors.betAmount}</p>
        )}
      </div>

      <div>
        <Label className="mb-2 sm:mb-3">Коефіцієнт</Label>
        <Input
          className="mb-2 sm:mb-3"
          name="coefficient"
          type="number"
          min={1.01}
          step="0.01"
          value={formData.coefficient}
          onChange={(e) => onChange("coefficient", e.target.value)}
        />

        {errors?.coefficient && (
          <p className="mt-1 text-sm text-red-500">{errors.coefficient}</p>
        )}
      </div>

      <div>
        <Label className="mb-2 sm:mb-3">Тип гри</Label>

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
          <p className="mt-1 text-sm text-red-500">{errors.gameType}</p>
        )}
      </div>
      <Button type="submit" className="mt-2 w-full sm:mt-4">
        Place Bet
      </Button>
    </form>
  );
};
