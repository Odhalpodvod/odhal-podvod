import { useContext } from "react";
import { ProgressContext } from "../context/progressContext.js";

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress musí být použit uvnitř <ProgressProvider>");
  }
  return context;
}
