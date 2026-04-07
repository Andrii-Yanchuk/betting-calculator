import { useState } from "react";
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

  return (
    <main className="flex justify-center items-center h-screen">
      <BetForm
        betAmount={formData.betAmount}
        coefficient={formData.coefficient}
        gameType={formData.gameType}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </main>
  );
}

export default App;
