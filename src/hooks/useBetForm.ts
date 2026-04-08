import type { ErrorType } from "@/types/ErrorType";
import type { BetFormData } from "@/types/BetFormData";
import { useState } from "react";

export const useBetForm = () => {
  const [formData, setFormData] = useState<BetFormData>({
    betAmount: "",
    coefficient: "",
    gameType: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const handleChange = (field: keyof BetFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validate = () => {
    const newErrors: ErrorType = {};
    const amount = parseFloat(formData.betAmount);
    const coeff = parseFloat(formData.coefficient);

    if (!formData.betAmount || isNaN(amount))
      newErrors.betAmount = "Введіть суму ставки";
    else if (amount <= 0) newErrors.betAmount = "Сума повинна бути більше 0";
    else if (amount > 100000) newErrors.betAmount = "Максимум 100 000";

    if (!formData.coefficient || isNaN(coeff))
      newErrors.coefficient = "Введіть коефіцієнт";
    else if (coeff < 1.01)
      newErrors.coefficient = "Мінімальний коефіцієнт 1.01";
    else if (coeff > 1000) newErrors.coefficient = "Максимум 1000";

    if (!formData.gameType) newErrors.gameType = "Оберіть тип гри";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    formData,
    errors,
    handleChange,
    validate,
  };
};
