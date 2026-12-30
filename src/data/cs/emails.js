export const EMAIL_SCENARIO = "Jsi student. Minulý týden sis na e-shopu **RychloShop** objednal bezdrátová sluchátka. Účet máš u **BankaPlus** a chodíš na školu s adresou **@skola-priklad.cz**.";

export const EMAILS = [
  {
    id: "banka",
    phishing: true,
    time: "8:14",
    from: {
      name: "BankaPlus – Bezpečnost",
      address: "bezpecnost@bankaplus-overeni.ru",
      clue: "Adresa nepatří bance. Skutečná banka píše ze své domény (@bankaplus.cz), ne z „bankaplus-overeni.ru“."
    },
    subject: {
      text: "⚠️ Váš účet bude ZABLOKOVÁN!",
      clue: "Výhrůžka a velká písmena v předmětu. Podvodník chce vyvolat paniku, abys jednal rychle a nepřemýšlel."
    },
    body: [
      { text: "Vážený kliente,", clue: "Neosobní oslovení. Tvoje banka zná tvoje jméno." },
      { text: "zaznamenali jsme podezřelou aktivitu na Vašem účtu. Z bezpečnostních důvodů je nutné ověřit Vaši identitu." },
      { text: "Pokud své údaje neověříte do 24 hodin, bude účet trvale zablokován a prostředky zmrazeny.", clue: "Časový nátlak a výhrůžka. Banka nikdy nežádá ověření údajů pod hrozbou zablokování." },
      { type: "link", text: "https://www.bankaplus.cz/overeni", url: "http://bankaplus-overeni.ru/login.php", clue: "Text odkazu vypadá jako stránka banky, ale ve skutečnosti vede na úplně jinou doménu: bankaplus-overeni.ru." },
      { text: "Děkujeme za spolupráci,\nTým BankaPlus" }
    ],
    summary: "Klasický phishing: falešný odesílatel, panika, časový nátlak a odkaz, který vede jinam, než tvrdí. Banka tě nikdy nepožádá o zadání údajů přes odkaz v e-mailu – vždy se přihlas sám přes aplikaci nebo web banky."
  },

  {
    id: "balik",
    phishing: true,
    time: "Včera",
    from: {
      name: "RychloPošta",
      address: "info@rychloposta.delivery-cz.com",
      clue: "Skutečná doména je „delivery-cz.com“, ne rychloposta.cz. Slovo „rychloposta“ je na začátku jen proto, aby adresa vypadala důvěryhodně."
    },
    subject: { text: "Vaše zásilka čeká na doručení" },
    body: [
      { text: "Dobrý den," },
      { text: "Vaši zásilku nebylo možné doručit z důvodu nedoplaceného poštovného." },
      { text: "Pro doručení prosím uhraďte poplatek 29 Kč.", clue: "Malá částka má působit nevinně. Podvodníkům nejde o 29 Kč, ale o číslo tvé platební karty." },
      { type: "link", text: "Zaplatit 29 Kč", url: "https://rychloposta-platba.xyz/karta", clue: "Odkaz vede na podivnou doménu .xyz, ne na web dopravce." },
      { text: "Pokud poplatek neuhradíte do 48 hodin, zásilka bude vrácena odesílateli.", clue: "Opět časový nátlak – nemáš mít čas si to ověřit." },
      { text: "Váš tým RychloPošta" }
    ],
    summary: "Velmi častý podvod, protože hodně lidí opravdu čeká balík. Stav zásilky si vždy ověř přímo na webu nebo v aplikaci dopravce podle čísla zásilky – nikdy přes odkaz v e-mailu nebo SMS."
  },

  {
    id: "objednavka",
    phishing: false,
    time: "Včera",
    from: { name: "RychloShop", address: "objednavky@rychloshop.cz" },
    subject: { text: "Potvrzení objednávky č. 458712" },
    body: [
      { text: "Dobrý den, {jmeno}," },
      { text: "děkujeme za Vaši objednávku. Bezdrátová sluchátka Vám dorazí během 2–3 pracovních dnů." },
      { text: "Stav objednávky můžete kdykoliv sledovat ve svém účtu:" },
      { type: "link", text: "https://www.rychloshop.cz/moje-objednavky", url: "https://www.rychloshop.cz/moje-objednavky" },
      { text: "Děkujeme, že nakupujete u nás.\nTým RychloShop" }
    ],
    summary: "Tento e-mail je v pořádku: odesílatel je z oficiální domény, oslovuje tě jménem, odpovídá tvé skutečné objednávce, nic po tobě nechce a odkaz vede tam, kam tvrdí. (I tak je nejbezpečnější otevřít e-shop ručně.)"
  },

  {
    id: "rozvrh",
    phishing: false,
    time: "Po",
    from: { name: "Mgr. Jana Nováková", address: "jana.novakova@skola-priklad.cz" },
    subject: { text: "Změna rozvrhu na příští týden" },
    body: [
      { text: "Dobrý den všem," },
      { text: "v příloze posílám upravený rozvrh na příští týden. V úterý odpadá 3. hodina matematiky, náhradou bude ve čtvrtek 6. hodinu." },
      { text: "Změna je zapsaná i ve školním informačním systému." },
      { text: "Hezký den,\nJana Nováková" }
    ],
    attachment: { name: "rozvrh_tyden_49.pdf" },
    summary: "Bezpečný e-mail: školní doména, věcný obsah bez nátlaku, příloha je obyčejné PDF a informaci si můžeš ověřit i ve školním systému."
  },

  {
    id: "reditel",
    phishing: true,
    time: "Po",
    from: {
      name: "Ing. Karel Dvořák – ředitel",
      address: "reditel.dvorak.skola@gmail.com",
      clue: "Ředitel by psal ze školní adresy (@skola-priklad.cz), ne ze soukromého Gmailu. Gmail s jakýmkoliv jménem si může založit kdokoliv."
    },
    subject: { text: "Rychlá prosba" },
    body: [
      { text: "Ahoj {jmeno}," },
      { text: "jsem teď na poradě a nemůžu telefonovat, ale potřeboval bych od tebe rychle pomoct.", clue: "Výmluva, proč nemůže volat – abys si to nemohl ověřit telefonem." },
      { text: "Kup prosím 4 dárkové karty Google Play po 500 Kč a pošli mi fotky kódů. Peníze ti hned zítra vrátím.", clue: "Dárkové karty jsou oblíbený způsob podvodníků, jak získat peníze, které nejdou vystopovat. Žádný ředitel tě o to nepožádá." },
      { text: "Je to překvapení pro kolegy, tak to prosím nikomu neříkej.", clue: "Žádost o utajení – podvodník nechce, abys to s někým probral a ověřil." },
      { text: "Díky moc,\nK. Dvořák" }
    ],
    summary: "Podvod typu „falešný šéf“. Útočník se vydává za někoho s autoritou, tlačí na rychlost a utajení. Takovou žádost si vždy ověř jinou cestou – osobně nebo telefonem na číslo, které znáš."
  },

  {
    id: "faktura",
    phishing: true,
    time: "28. 11.",
    from: {
      name: "Účetní oddělení",
      address: "fakturace@ucetni-sluzby.biz",
      clue: "Neznámý odesílatel, se kterým nemáš nic společného – nikdy jsi od nich nic neobjednal."
    },
    subject: {
      text: "Faktura č. 2026-1145 – NEUHRAZENO",
      clue: "Faktura za něco, co sis neobjednal, a výhrůžné „NEUHRAZENO“ velkými písmeny."
    },
    body: [
      { text: "Dobrý den," },
      { text: "v příloze zasíláme fakturu za poskytnuté služby, která je již 14 dní po splatnosti." },
      { text: "Pro zobrazení faktury otevřete přiložený soubor.", clue: "Celý e-mail je postavený tak, abys otevřel přílohu." },
      { text: "V případě neuhrazení předáme pohledávku k vymáhání.", clue: "Výhrůžka, která má vyvolat strach." },
      { text: "S pozdravem\nÚčetní oddělení" }
    ],
    attachment: {
      name: "faktura_2026-1145.pdf.exe",
      clue: "Dvojitá přípona! Soubor se tváří jako PDF, ale končí na .exe – je to program, který by po spuštění mohl nakazit počítač."
    },
    summary: "Podvod s nakaženou přílohou. Nikdy neotvírej nečekané přílohy, hlavně soubory .exe, .zip nebo s dvojitou příponou. Pokud si nejsi jistý, zeptej se odesílatele jinou cestou."
  }
];