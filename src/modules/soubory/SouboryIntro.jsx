import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka cvičení
export default function SouboryIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="fileWarning">Nebezpečné soubory a aktualizace</ModuleTitle>
        <p className="subtitle">
          Viry a jiný malware se do počítače nejčastěji nedostanou samy – pustíš si je tam ty. Stačí otevřít
          „fakturu“, nainstalovat falešnou aktualizaci nebo uvěřit oknu, které tvrdí, že máš virus.
        </p>

        <h2>Na co si dát pozor</h2>
        <ul className="tips">
          <li><Icon name="file" /><span><strong>Skryté přípony</strong> – „faktura.pdf“ může být ve skutečnosti „faktura.pdf.exe“. Koukej na typ souboru.</span></li>
          <li><Icon name="alert" /><span><strong>Strašení</strong> – web nepozná, jestli máš virus. Okno „počítač je napaden“ je vždy podvod.</span></li>
          <li><Icon name="refresh" /><span><strong>Aktualizace</strong> – jen přes nastavení systému nebo obchod s aplikacemi, nikdy z webu.</span></li>
          <li><Icon name="shield" /><span><strong>„Vypni antivirus“</strong> – kdo to po tobě chce, ví, že by ho antivirus zastavil.</span></li>
        </ul>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Přečti si situaci.</li>
          <li>Prohlédni si okno a klikni na <strong>Zobrazit podrobnosti</strong> – uvidíš, co je skryté.</li>
          <li>Vyber, jak zareaguješ (můžeš kliknout i přímo na tlačítko v okně).</li>
        </ol>

        <p className="scoring">
          Body: nejlepší reakce <strong>+2</strong> · ujde to <strong>+1</strong> · naletěl jsi <strong>0</strong>
        </p>
        <button onClick={onStart} className="btn">Začít <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
