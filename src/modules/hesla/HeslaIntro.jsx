import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka modulu
export default function HeslaIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="key">Silná hesla</ModuleTitle>
        <p className="subtitle">
          Heslo je klíč od tvého účtu. Útočníci hesla nehádají ručně – používají programy, které zkusí
          miliardy kombinací za sekundu a znají nejčastější hesla, slova i vzory, které lidé používají.
        </p>

        <h2>Co dělá heslo silným</h2>
        <ul className="tips">
          <li><Icon name="listChecks" /><span><strong>Délka</strong> – je nejdůležitější. Každý znak navíc násobí počet kombinací.</span></li>
          <li><Icon name="refresh" /><span><strong>Nepředvídatelnost</strong> – žádná jména, roky narození, „123“ nebo „qwertz“.</span></li>
          <li><Icon name="key" /><span><strong>Heslová fráze</strong> – pár náhodných slov (<code>modry-slon-tanci-na-strese</code>) je dlouhé a dá se zapamatovat.</span></li>
          <li><Icon name="users" /><span><strong>Každý účet jiné heslo</strong> – když unikne jedno, ostatní zůstanou v bezpečí.</span></li>
          <li><Icon name="smartphone" /><span><strong>Dvoufázové ověření</strong> – i když heslo unikne, útočník bez tvého mobilu neprojde.</span></li>
        </ul>

        <h2>Co tě čeká</h2>
        <ol className="steps">
          <li><strong>Laboratoř hesel</strong> – zkoušej hesla a plň výzvy.</li>
          <li><strong>Které heslo je silnější?</strong> – 5 dvojic.</li>
          <li><strong>Pravda, nebo mýtus?</strong> – 5 tvrzení o heslech.</li>
        </ol>

        <p className="scoring">
          Body: výzvy <strong>+1 až +2</strong> · každá správná dvojice <strong>+1</strong> ·
          každá správná odpověď v mýtech <strong>+1</strong>
        </p>
        <button onClick={onStart} className="btn">Do laboratoře <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
