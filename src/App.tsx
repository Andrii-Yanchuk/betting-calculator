import { useMemo, useState } from "react";
import "./App.css";
import { BetForm } from "./components/BetForm";
import type { ErrorType } from "./types/ErrorType";

function App() {
  const [formData, setFormData] = useState({
    betAmount: "",
    coefficient: "",
    gameType: "",
  });
  const [errors, setErrors] = useState<ErrorType>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return;

    console.log("Form Data:", formData);
  };

  const result = useMemo(() => {
    const amount = parseFloat(formData.betAmount);
    const coeff = parseFloat(formData.coefficient);
    if (isNaN(amount) || isNaN(coeff) || amount <= 0 || coeff < 1.01)
      return null;
    const win = amount * coeff;
    return { win, profit: win - amount };
  }, [formData.betAmount, formData.coefficient]);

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

  return (
    <main className="flex justify-center items-center h-screen">
      <BetForm
        betAmount={formData.betAmount}
        coefficient={formData.coefficient}
        gameType={formData.gameType}
        onChange={handleChange}
        onSubmit={handleSubmit}
        errors={errors}
      />

      {result && (
        <div>
          <p>Виграш: {result.win.toFixed(2)}</p>
          <p>Прибуток: {result.profit.toFixed(2)}</p>
        </div>
      )}
    </main>
  );
}

export default App;
