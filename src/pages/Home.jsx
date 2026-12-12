import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../hooks/useProgress.js";
import { MODULES } from "../data/modules.js";
import Icon from "../components/Icon.jsx";

export default function Home() {
  const { user, createUser, resetProgress } = useProgress();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    createUser(trimmed);
    navigate("/dashboard");
  }

  function handleNewUser() {
    if (confirm("Opravdu chceš smazat dosavadní postup a začít znovu?")) {
      resetProgress();
      setName("");
    }
  }

  const practice = MODULES.filter(m => !m.final);

  return (
    <main className="hero">
      <div className="hero-box">
        <div className="logo"><Icon name="shieldCheck" /> Odhal podvod</div>
        <h1>Naleť podvodníkům tady, ať jim nenaletíš doopravdy.</h1>
        <p className="lead">
          Interaktivní simulátor, ve kterém si bez rizika vyzkoušíš odhalit podvodné e-maily, falešné weby
          a e-shopy, nebezpečné soubory, podvodné SMS i telefonáty. {practice.length} cvičení a na konci
          závěrečná výzva s certifikátem.
        </p>

        <ul className="features">
          {practice.map(m => (
            <li key={m.id}><Icon name={m.icon} /> {m.title}</li>
          ))}
          <li><Icon name="award" /> Certifikát na konci</li>
        </ul>

        {user ? (
          // Uživatel už existuje → nabídneme pokračování
          <div id="continue-box">
            <p>Vítej zpět, <strong>{user.name}</strong>.</p>
            <Link to="/dashboard" className="btn">Pokračovat <Icon name="arrowRight" /></Link>
            <button onClick={handleNewUser} className="btn btn-secondary">
              Začít znovu jako někdo jiný
            </button>
          </div>
        ) : (
          // Nový uživatel → formulář na jméno
          <form onSubmit={handleSubmit}>
            <label htmlFor="name-input">Jak ti máme říkat?</label>
            <div className="row">
              <input
                type="text"
                id="name-input"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Tvoje jméno nebo přezdívka"
                maxLength={30}
                required
                autoFocus
              />
              <button type="submit" className="btn">Začít trénink <Icon name="arrowRight" /></button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
