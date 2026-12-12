import { useContext } from "react";
import { ProgressContext } from "../context/progressContext.js";

// Vlastní hook – v jakékoliv komponentě stačí napsat: const { user } = useProgress();
export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress musí být použit uvnitř <ProgressProvider>");
  }
  return context;
}
