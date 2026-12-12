import { Navigate, Outlet } from "react-router-dom";
import { useProgress } from "../hooks/useProgress.js";

// Když uživatel nezadal jméno, pošle ho na úvodní stránku
export default function RequireUser() {
  const { user } = useProgress();
  if (!user) return <Navigate to="/" replace />;
  return <Outlet />;
}
