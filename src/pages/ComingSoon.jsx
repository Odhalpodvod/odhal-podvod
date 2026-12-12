import { Link } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import ModuleTitle from "../components/ModuleTitle.jsx";

export default function ComingSoon({ module }) {
  return (
    <>
      <Topbar />
      <main className="container">
        <div className="card intro-card">
          <ModuleTitle icon={module.icon}>{module.title}</ModuleTitle>
          <p className="subtitle">Tento modul zatím není hotový.</p>
          <Link to="/dashboard" className="btn">Zpět na přehled</Link>
        </div>
      </main>
    </>
  );
}
