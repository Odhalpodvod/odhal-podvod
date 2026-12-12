import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka cvičení
export default function EshopIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="cart">Falešné e-shopy</ModuleTitle>
        <p className="subtitle">
          Falešný e-shop vypadá jako normální obchod – má fotky, ceny, košík i recenze. Jenže po zaplacení
          zboží nepřijde, nebo přijde levná napodobenina. Naučíš se obchod prověřit dřív, než zaplatíš.
        </p>

        <h2>Co si zkontrolovat</h2>
        <ul className="tips">
          <li><Icon name="target" /><span><strong>Cena</strong> – sleva 70–90 % na značkové zboží je skoro vždy past.</span></li>
          <li><Icon name="users" /><span><strong>Kontakt a firma</strong> – IČO, adresa, telefon. Jen formulář nebo e-mail nestačí.</span></li>
          <li><Icon name="creditCard" /><span><strong>Platba</strong> – jen převod předem nebo kryptoměna = peníze nejdou vrátit.</span></li>
          <li><Icon name="star" /><span><strong>Recenze</strong> – samé pětihvězdičkové, stejným stylem a ze stejného dne jsou podezřelé.</span></li>
          <li><Icon name="clock" /><span><strong>Stáří webu a tlak</strong> – web starý pár dní, odpočet „akce končí za 10 minut“.</span></li>
        </ul>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Přečti si, jak ses na obchod dostal.</li>
          <li><strong>Prověř obchod</strong> – otevři aspoň dvě části (kontakt, platba, recenze, o webu).</li>
          <li>Rozhodni se: <strong>koupit</strong>, nebo <strong>nekoupit</strong>?</li>
          <li>Když nekoupíš, označ <strong>varovné signály</strong>, které jsi našel.</li>
        </ol>

        <p className="scoring">
          Body: správné rozhodnutí <strong>+2</strong> · každý správně označený signál <strong>+1</strong> ·
          signál, který tam nebyl <strong>−1</strong>
        </p>
        <button onClick={onStart} className="btn">Začít nakupovat <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
