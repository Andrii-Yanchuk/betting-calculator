import "./App.css";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { BetForm } from "./components/BetForm";
import { BetResult } from "./components/BetResult";
import { BetHistory } from "./components/BetHistory";
import { Button } from "./components/ui/button";
import type { BetType } from "./types/BetType";
import { useBetForm } from "./hooks/useBetForm";
import { useBetHistory } from "./hooks/useBetHistory";
import { useBetCalculator } from "./hooks/useBetCalculator";
import { Chart } from "./components/Chart";
import { Label } from "./components/ui/label";
import type { ThemeType } from "./types/ThemeType";

const THEME_STORAGE_KEY = "betting-calculator-theme";

function App() {
  const { formData, errors, handleChange, validate } = useBetForm();
  const { history, addToHistory, clearHistory } = useBetHistory();
  const result = useBetCalculator(formData);
  const [theme, setTheme] = useState<ThemeType>(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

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
      <div className="mx-auto mb-4 flex w-full max-w-7xl items-center justify-between gap-3">
        <div className="text-left">
          <Label className="text-xl font-semibold sm:text-2xl">
            Betting Calculator
          </Label>
          <p className="text-sm text-muted-foreground">
            Calculate bets and keep a short history.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
          className="shrink-0"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <IconSun /> : <IconMoon />}
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </Button>
      </div>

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
