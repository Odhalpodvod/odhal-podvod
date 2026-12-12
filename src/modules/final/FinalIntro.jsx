import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka závěrečné výzvy
export default function FinalIntro({ total, pass, hasCertificate, onStart, onShowCert }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="briefcase">Den v kanceláři</ModuleTitle>
        <p className="subtitle">
          Je pondělí ráno a ty začínáš brigádu v kanceláři. Během dne ti přijdou e-maily, SMS a odkazy,
          stáhneš pár souborů, budeš vybírat hesla a dokonce ti zavolá „technik z banky“. Teď ukážeš, co ses naučil.
        </p>

        <h2>Pravidla</h2>
        <ul className="tips">
          <li><Icon name="listChecks" /><span><strong>{total} úkolů</strong> – mix ze všech cvičení.</span></li>
          <li><Icon name="clock" /><span><strong>Časový limit</strong> – na každý úkol máš 20–25 sekund.</span></li>
          <li><Icon name="star" /><span><strong>Body</strong> – 100 za správnou odpověď, až 100 za rychlost a bonus za sérii správných odpovědí.</span></li>
          <li><Icon name="award" /><span><strong>Certifikát</strong> – když odpovíš správně aspoň na {pass} z {total}, získáš certifikát se svým jménem.</span></li>
          <li className="only-hover"><Icon name="monitor" /><span><strong>Klávesy</strong> – odpovídat můžeš i klávesami 1, 2, 3 a pokračovat Enterem.</span></li>
        </ul>

        <div className="intro-actions">
          <button className="btn" onClick={onStart}>Začít pracovní den <Icon name="arrowRight" /></button>
          {hasCertificate && (
            <button className="btn btn-secondary" onClick={onShowCert}><Icon name="award" /> Zobrazit můj certifikát</button>
          )}
        </div>
      </div>
    </section>
  );
}
