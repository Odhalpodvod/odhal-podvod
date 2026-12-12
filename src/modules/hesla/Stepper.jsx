const STEPS = [
  ["lab", "1. Laboratoř"],
  ["pairs", "2. Které je silnější?"],
  ["myths", "3. Pravda, nebo mýtus?"]
];

// Ukazatel kroků nahoře
export default function Stepper({ step }) {
  const currentIndex = STEPS.findIndex(([id]) => id === step);
  return (
    <ol className="stepper">
      {STEPS.map(([id, label], i) => (
        <li key={id} className={i === currentIndex ? "active" : i < currentIndex ? "done" : ""}>
          {label}
        </li>
      ))}
    </ol>
  );
}
