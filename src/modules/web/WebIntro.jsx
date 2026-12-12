import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka modulu
export default function WebIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="globe">Falešné weby</ModuleTitle>
        <p className="subtitle">
          Podvodníci umí zkopírovat vzhled stránky banky nebo e-shopu do posledního pixelu.
          Jediné, co zkopírovat nemůžou, je <strong>adresa</strong>. Proto se teď naučíš číst adresní řádek.
        </p>

        <h2>Jak číst adresu</h2>
        <div className="url-anatomy">
          <span className="ua-proto">https://</span>
          <span className="ua-sub">www.</span>
          <span className="ua-main">bankaplus.cz</span>
          <span className="ua-path">/prihlaseni</span>
        </div>
        <div className="ua-legend">
          <span><i className="proto"></i>protokol</span>
          <span><i className="sub"></i>subdoména</span>
          <span><i className="main"></i>hlavní doména = skutečný majitel</span>
          <span><i className="path"></i>cesta (stránka na webu)</span>
        </div>
        <p>
          Hlavní doména je vždy <strong>poslední část před prvním lomítkem „/“</strong> – název + koncovka (.cz, .com…).
          Všechno vlevo od ní jsou subdomény a ty si majitel domény může pojmenovat, jak chce.
        </p>

        <h2>Triky podvodníků</h2>
        <ul className="tips">
          <li><Icon name="globe" /><span><strong>Název v subdoméně</strong> – <code>bankaplus.cz.overeni-uctu.com</code> patří doméně <strong>overeni-uctu.com</strong>, ne bance.</span></li>
          <li><Icon name="search" /><span><strong>Překlepy</strong> – <code>bankap1us.cz</code> (jednička místo „l“), <code>rychl0shop.cz</code> (nula místo „o“).</span></li>
          <li><Icon name="lock" /><span><strong>Zámek neznamená bezpečí</strong> – HTTPS jen šifruje spojení. Podvodník ho má zdarma taky.</span></li>
          <li><Icon name="monitor" /><span><strong>Vzhled nic nedokazuje</strong> – logo, barvy i texty se dají zkopírovat.</span></li>
        </ul>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Přečti si situaci – jak ses na stránku dostal.</li>
          <li><strong>Klikni v adresním řádku na hlavní doménu.</strong></li>
          <li>Rozhodni se: <strong>přihlásit se</strong>, nebo <strong>odejít</strong>?</li>
        </ol>

        <p className="scoring">Body: správně určená doména <strong>+1</strong> · správné rozhodnutí <strong>+2</strong></p>
        <button onClick={onStart} className="btn">Otevřít prohlížeč <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
