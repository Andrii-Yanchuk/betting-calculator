import { useMemo, useState } from "react";
import "./App.css";
import { BetForm } from "./components/BetForm";

function App() {
  const [formData, setFormData] = useState({
    betAmount: "",
    coefficient: "",
    gameType: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!formData.gameType) {
      alert("Будь ласка, виберіть тип гри.");
      return;
    }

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

  return (
    <main className="flex justify-center items-center h-screen">
      <BetForm
        betAmount={formData.betAmount}
        coefficient={formData.coefficient}
        gameType={formData.gameType}
        onChange={handleChange}
        onSubmit={handleSubmit}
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
