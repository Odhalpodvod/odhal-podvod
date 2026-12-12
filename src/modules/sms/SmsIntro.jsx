import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";

// Úvodní obrazovka modulu
export default function SmsIntro({ onStart }) {
  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="message">Podvodné SMS a zprávy</ModuleTitle>
        <p className="subtitle">
          Podvodníci nepíšou jen e-maily. Čím dál častěji posílají SMS nebo zprávy na WhatsAppu –
          tváří se jako dopravce, banka, soutěž, nebo dokonce jako někdo z tvé rodiny či kamarádů.
        </p>

        <h2>Na co si dát pozor</h2>
        <ul className="tips">
          <li><Icon name="help" /><span><strong>Neznámé nebo zahraniční číslo</strong> – hlavně když se vydává za firmu nebo někoho blízkého.</span></li>
          <li><Icon name="link" /><span><strong>Odkaz ve zprávě</strong> – zkontroluj hlavní doménu, nebo radši na odkaz vůbec neklikej.</span></li>
          <li><Icon name="clock" /><span><strong>Spěch</strong> – „do 24 hodin“, „rychle prosím“, „za 2 hodiny propadne“.</span></li>
          <li><Icon name="creditCard" /><span><strong>Žádost o peníze nebo kód</strong> – „mám nové číslo, pošli peníze“, „přepošli mi kód, co ti přišel“.</span></li>
          <li><Icon name="gift" /><span><strong>Výhra, o kterou ses nesnažil</strong> – nemůžeš vyhrát soutěž, do které ses nepřihlásil.</span></li>
        </ul>

        <div className="scenario">
          <strong>Zlaté pravidlo:</strong> když si nejsi jistý, <strong>ověř si to jinou cestou</strong> –
          zavolej na číslo, které znáš, otevři oficiální aplikaci nebo se zeptej osobně.
        </div>

        <h2>Jak na to</h2>
        <ol className="steps">
          <li>Přečti si situaci a zprávu, která ti přijde.</li>
          <li>
            <span className="only-hover">Klikni</span><span className="only-touch">Klepni</span> na odkaz
            ve zprávě a podívej se, kam vede (nic se neotevře).
          </li>
          <li>Vyber, jak zareaguješ. Pozor – příběh pokračuje podle tvých odpovědí.</li>
        </ol>

        <p className="scoring">
          Body: nejlepší reakce <strong>+2</strong> · ujde to <strong>+1</strong> · naletěl jsi <strong>0</strong>
        </p>
        <button onClick={onStart} className="btn">Zapnout telefon <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
