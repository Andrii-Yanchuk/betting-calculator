import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { BetForm } from "./components/BetForm";
import type { ErrorType } from "./types/ErrorType";
import { BetResult } from "./components/BetResult";
import { BetHistory } from "./components/BetHistory";
import type { BetType } from "./types/BetType";

function App() {
  const [formData, setFormData] = useState({
    betAmount: "",
    coefficient: "",
    gameType: "",
  });
  const [errors, setErrors] = useState<ErrorType>({});
  const [history, setHistory] = useState<BetType[]>(() => {
    const saved = localStorage.getItem("betHistory");
    return saved ? JSON.parse(saved) : [];
  });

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

    const amount = parseFloat(formData.betAmount);
    const coefficient = parseFloat(formData.coefficient);

    const potentialWin = amount * coefficient;

    const bet: BetType = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now(),
      date: new Date().toLocaleString(),
      amount,
      coefficient,
      gameType: formData.gameType,
      potentialWin,
      profit: potentialWin - amount,
    };

    addToHistory(bet);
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

  useEffect(() => {
    localStorage.setItem("betHistory", JSON.stringify(history));
  }, [history]);

  // Додавання ставки (FIFO — максимум 5)
  const addToHistory = (bet: BetType) => {
    setHistory((prev) => [bet, ...prev].slice(0, 5));
  };

  // Очищення
  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <main className="flex justify-center items-center h-screen gap-6">
      <BetForm
        betAmount={formData.betAmount}
        coefficient={formData.coefficient}
        gameType={formData.gameType}
        onChange={handleChange}
        onSubmit={handleSubmit}
        errors={errors}
      />

      <BetResult result={result} gameType={formData.gameType} />
      <BetHistory history={history} onClear={clearHistory} />
    </main>
  );
}

export default App;
