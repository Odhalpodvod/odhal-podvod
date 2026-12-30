import { useT } from "../../hooks/useLanguage.js";

const STEPS = [
  ["lab", "hesla.stepLab"],
  ["pairs", "hesla.stepPairs"],
  ["myths", "hesla.stepMyths"]
];

export default function Stepper({ step }) {
  const t = useT();
  const currentIndex = STEPS.findIndex(([id]) => id === step);
  return (
    <ol className="stepper">
      {STEPS.map(([id, key], i) => (
        <li key={id} className={i === currentIndex ? "active" : i < currentIndex ? "done" : ""}>
          {t(key)}
        </li>
      ))}
    </ol>
  );
}
