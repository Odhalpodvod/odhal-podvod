import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka modulu
export default function EmailIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="mail">Podvodné e-maily</ModuleTitle>
        <p className="subtitle">
          Phishing je podvodný e-mail, který se tváří jako zpráva od banky, obchodu nebo někoho, koho znáš.
          Cílem je ukrást tvoje údaje, peníze, nebo ti do počítače dostat virus.
        </p>

        <h2>Na co si dát pozor</h2>
        <ul className="tips">
          <li><Icon name="user" /><span><strong>Odesílatel</strong> – sedí adresa (část za @) s firmou, za kterou se vydává?</span></li>
          <li><Icon name="clock" /><span><strong>Nátlak a panika</strong> – „do 24 hodin“, „účet bude zablokován“…</span></li>
          <li><Icon name="link" /><span><strong>Odkazy</strong> – kam odkaz doopravdy vede? Text odkazu může lhát.</span></li>
          <li><Icon name="paperclip" /><span><strong>Přílohy</strong> – nečekané soubory, přípona .exe, dvojité přípony.</span></li>
          <li><Icon name="help" /><span><strong>Divné oslovení a žádosti</strong> – „Vážený kliente“, dárkové karty, „nikomu to neříkej“.</span></li>
        </ul>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Otevři e-mail a <strong>klikni na každou část, která ti připadá podezřelá</strong> – zvýrazní se červeně.</li>
          <li>
            <span className="only-hover">Najeď myší na odkaz</span>
            <span className="only-touch">Klepni na odkaz</span> a podívej se, kam doopravdy vede.
          </li>
          <li>Rozhodni se: <strong>bezpečný</strong>, nebo <strong>podvod</strong>?</li>
        </ol>

        <div className="scenario">
          <strong>Tvoje situace:</strong> Jsi student. Minulý týden sis na e-shopu <strong>RychloShop</strong> objednal
          bezdrátová sluchátka. Účet máš u <strong>BankaPlus</strong> a chodíš na školu s adresou <strong>@skola-priklad.cz</strong>.
        </div>

        <p className="scoring">
          Body: správné rozhodnutí <strong>+2</strong> · každý nalezený varovný znak <strong>+1</strong> ·
          označení něčeho, co je v pořádku <strong>−1</strong>
        </p>

        <button onClick={onStart} className="btn">Otevřít schránku <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
