import Icon from "./Icon.jsx";

// Nadpis modulu s ikonou v rámečku
export default function ModuleTitle({ icon, children }) {
  return (
    <h1 className="module-title">
      <span className="title-icon"><Icon name={icon} /></span>
      {children}
    </h1>
  );
}
