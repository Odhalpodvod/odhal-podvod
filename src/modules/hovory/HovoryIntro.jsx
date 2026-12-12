import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka cvičení
export default function HovoryIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="phone">Podvodné hovory a QR kódy</ModuleTitle>
        <p className="subtitle">
          Podvodníci nepíšou jen zprávy – volají. Vydávají se za banku, technickou podporu nebo dokonce za někoho
          z rodiny. A čím dál častěji lepí vlastní QR kódy přes ty pravé, třeba na parkovacích automatech.
        </p>

        <h2>Na co si dát pozor</h2>
        <ul className="tips">
          <li><Icon name="phone" /><span><strong>Číslo na displeji se dá podvrhnout</strong> – i když vidíš číslo banky, nemusí volat banka.</span></li>
          <li><Icon name="key" /><span><strong>Kódy, PIN a hesla</strong> – nikdo, kdo ti volá, je po tobě nesmí chtít. Ani banka, ani policie.</span></li>
          <li><Icon name="monitor" /><span><strong>Vzdálený přístup</strong> – nikdy si na žádost volajícího neinstaluj program, přes který se připojí k počítači.</span></li>
          <li><Icon name="users" /><span><strong>Napodobený hlas</strong> – umělá inteligence umí napodobit hlas blízkého člověka podle krátké nahrávky.</span></li>
          <li><Icon name="qr" /><span><strong>Přelepené QR kódy</strong> – nálepka přes jiný kód nebo podivná doména po naskenování = nepoužívat.</span></li>
        </ul>

        <div className="scenario">
          <strong>Zlaté pravidlo:</strong> když ti někdo volá a chce peníze, kód nebo přístup k počítači,
          <strong> zavěs a zavolej sám</strong> na číslo, které znáš.
        </div>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Přečti si situaci.</li>
          <li>Hovor můžeš <strong>přijmout</strong>, nebo <strong>odmítnout</strong>. QR kód můžeš <strong>naskenovat</strong>.</li>
          <li>Vyber, co řekneš nebo uděláš. Rozhovor pokračuje podle tvých odpovědí.</li>
        </ol>

        <p className="scoring">
          Body: nejlepší reakce <strong>+2</strong> · ujde to <strong>+1</strong> · naletěl jsi <strong>0</strong>
        </p>
        <button onClick={onStart} className="btn">Začít <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
