import Icon from "./Icon.jsx";

export default function ModuleTitle({ icon, children }) {
  return (
    <h1 className="module-title">
      <span className="title-icon"><Icon name={icon} /></span>
      {children}
    </h1>
  );
}
