import "./App.css";
import { BetForm } from "./components/BetForm";
import { BetResult } from "./components/BetResult";
import { BetHistory } from "./components/BetHistory";
import type { BetType } from "./types/BetType";
import { useBetForm } from "./hooks/useBetForm";
import { useBetHistory } from "./hooks/useBetHistory";
import { useBetCalculator } from "./hooks/useBetCalculator";
import { Chart } from "./components/Chart";

function App() {
  const { formData, errors, handleChange, validate } = useBetForm();
  const { history, addToHistory, clearHistory } = useBetHistory();
  const result = useBetCalculator(formData);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid || !result) return;

    const bet: BetType = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now(),
      date: new Date().toLocaleString(),
      amount: result.amount,
      coefficient: result.coefficient,
      gameType: formData.gameType,
      potentialWin: result.potentialWin,
      profit: result.profit,
    };

    addToHistory(bet);
  };

  return (
    <main className="w-full px-3 py-4 sm:px-4 sm:py-6 lg:px-6">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        <section className="space-y-4 lg:space-y-6">
          <BetForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            errors={errors}
          />
          <BetResult result={result} gameType={formData.gameType} />
        </section>

        <section className="space-y-4 lg:space-y-6">
          <BetHistory history={history} onClear={clearHistory} />
          <Chart history={history} />
        </section>
      </div>
    </main>
  );
}

export default App;
