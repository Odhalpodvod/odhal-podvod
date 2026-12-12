import Icon from "../../components/Icon.jsx";

// Co se „stalo“ v prohlížeči po rozhodnutí
export default function Outcome({ site, loggedIn, userName }) {
  if (site.fake && loggedIn) {
    return (
      <div className="outcome outcome-hacked">
        <div className="outcome-icon"><Icon name="alert" /></div>
        <h2>Naletěl jsi</h2>
        <p>Tvoje údaje právě odešly na server {site.parsed.mainDomain}, který patří útočníkovi.</p>
        <p className="outcome-sub">Útočník teď zná:</p>
        <ul className="stolen-list">
          {site.page.fields.map(f => <li key={f.label}><Icon name="unlock" /> {f.label}</li>)}
        </ul>
        <p className="outcome-sub">
          Kdyby se to stalo doopravdy: hned si změň heslo (i všude, kde používáš stejné), a pokud jsi zadal kartu,
          okamžitě zavolej do banky a kartu zablokuj.
        </p>
      </div>
    );
  }

  if (site.fake && !loggedIn) {
    return (
      <div className="outcome outcome-safe">
        <div className="outcome-icon"><Icon name="shieldCheck" /></div>
        <h2>Odešel jsi včas</h2>
        <p>
          Podvodníci od tebe nic nezískali. Přesně tak to dělej i doopravdy – zavři stránku a přihlas se sám
          přes aplikaci nebo adresu, kterou znáš.
        </p>
      </div>
    );
  }

  if (loggedIn) {
    return (
      <div className="outcome outcome-safe">
        <div className="outcome-icon"><Icon name="checkCircle" /></div>
        <h2>Přihlášení proběhlo</h2>
        <p>Vítej, {userName}. Stránka byla pravá a tvoje údaje jsou v bezpečí.</p>
      </div>
    );
  }

  return (
    <div className="outcome outcome-neutral">
      <div className="outcome-icon"><Icon name="info" /></div>
      <h2>Tahle stránka byla pravá</h2>
      <p>Opatrnost je dobrá vlastnost, ale je potřeba umět poznat i stránku, které věřit můžeš.</p>
    </div>
  );
}
