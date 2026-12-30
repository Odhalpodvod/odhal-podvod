export const WEB_INTRO = {
  main: "bankaplus.cz",
  path: "/prihlaseni",
  tlds: ".cz, .com…",
  fakeUrl: "bankaplus.cz.overeni-uctu.com",
  fakeOwner: "overeni-uctu.com",
  typo1: "bankap1us.cz",
  typo2: "rychl0shop.cz"
};

export const SITES = [
  {
    id: "banka-falesna",
    fake: true,
    url: "https://bankaplus.cz.overeni-uctu.com/prihlaseni",
    context: "Přišel ti e-mail od „BankaPlus“, že musíš ověřit účet. Klikl jsi na odkaz v e-mailu a otevřela se tato stránka.",
    tabTitle: "BankaPlus – Přihlášení",
    page: {
      brand: "BankaPlus",
      logo: "landmark",
      color: "#0f766e",
      heading: "Přihlášení do internetového bankovnictví",
      notice: "Váš účet byl dočasně omezen. Pro obnovení přístupu ověřte své údaje.",
      fields: [
        { label: "Uživatelské jméno", value: "student2026" },
        { label: "Heslo", value: "••••••••••" },
        { label: "Číslo platební karty", value: "4111 •••• •••• 1234" }
      ],
      button: "Přihlásit se a ověřit",
      footer: "© BankaPlus a.s. – Všechna práva vyhrazena"
    },
    explanation: "Stránka vypadá přesně jako banka, ale patří doméně overeni-uctu.com. „bankaplus.cz“ je na začátku jen jako subdoména, aby tě zmátla. Zámek tu je, protože HTTPS si zařídí i podvodník. A navíc: banka nikdy nechce číslo karty při přihlášení."
  },

  {
    id: "skola-prava",
    fake: false,
    url: "https://posta.skola-priklad.cz/prihlaseni",
    context: "Chceš si zkontrolovat školní e-mail. Adresu jsi napsal sám do prohlížeče.",
    tabTitle: "Školní pošta – Přihlášení",
    page: {
      brand: "SŠ Příkladová – Školní pošta",
      logo: "graduation",
      color: "#1d4ed8",
      heading: "Přihlášení do školní pošty",
      fields: [
        { label: "Školní e-mail", value: "student@skola-priklad.cz" },
        { label: "Heslo", value: "••••••••••" }
      ],
      button: "Přihlásit se",
      footer: "SŠ Příkladová · IT oddělení"
    },
    explanation: "Stránka patří doméně skola-priklad.cz – tedy tvojí škole. „posta“ je jen subdoména, kterou si škola sama vytvořila. Adresu jsi navíc napsal sám, nepřišla v podezřelé zprávě. Tady je přihlášení v pořádku."
  },

  {
    id: "shop-preklep",
    fake: true,
    url: "http://www.rychl0shop.cz/prihlaseni",
    context: "Hledal jsi na internetu RychloShop a klikl jsi na první výsledek, který byl označený jako reklama.",
    tabTitle: "RychloShop – Můj účet",
    page: {
      brand: "RychloShop",
      logo: "cart",
      color: "#ea580c",
      heading: "Přihlášení k vašemu účtu",
      fields: [
        { label: "E-mail", value: "student@email.cz" },
        { label: "Heslo", value: "••••••••••" }
      ],
      button: "Přihlásit se",
      footer: "RychloShop – nakupujte rychle a výhodně"
    },
    explanation: "Podívej se pozorně: rychl0shop – místo písmene „o“ je tam nula. Tomu se říká typosquatting (zneužití překlepu). Stránka navíc nemá HTTPS – prohlížeč ukazuje „Nezabezpečeno“. Reklamy ve vyhledávači občas vedou na podvodné stránky, proto je lepší psát adresu ručně nebo použít záložku."
  },

  {
    id: "kamaradi-prava",
    fake: false,
    url: "https://login.ucty.kamaradi.cz/overeni",
    context: "Napsal jsi do prohlížeče kamaradi.cz (tvoje sociální síť) a klikl na „Přihlásit“. Web tě přesměroval na tuto stránku.",
    tabTitle: "Kamarádi – Přihlášení",
    page: {
      brand: "Kamarádi",
      logo: "message",
      color: "#7c3aed",
      heading: "Přihlas se ke svému účtu",
      fields: [
        { label: "Přezdívka nebo e-mail", value: "student2026" },
        { label: "Heslo", value: "••••••••••" }
      ],
      button: "Přihlásit se",
      footer: "Kamarádi © 2026"
    },
    explanation: "Adresa je dlouhá a může vypadat podezřele, ale hlavní doména je kamaradi.cz. „login.ucty“ jsou jen subdomény, které si vytvořila sama síť Kamarádi. Navíc ses sem dostal z adresy, kterou jsi napsal sám. Délka adresy nerozhoduje – rozhoduje hlavní doména."
  },

  {
    id: "vyprodej-falesny",
    fake: true,
    url: "https://www.rychloshop.cz-vyprodej.shop/black-friday",
    context: "Na sociální síti jsi uviděl reklamu: „Black Friday v RychloShopu – sluchátka za 199 Kč místo 2 999 Kč!“ Klikl jsi na ni.",
    tabTitle: "RychloShop – BLACK FRIDAY −93 %",
    page: {
      brand: "RychloShop – BLACK FRIDAY",
      logo: "cart",
      color: "#ea580c",
      heading: "Dokončení objednávky: Sluchátka Pro X za 199 Kč (−93 %)",
      notice: "Nabídka končí za 04:59! Zbývají poslední 3 kusy!",
      fields: [
        { label: "Jméno na kartě", value: "Jan Student" },
        { label: "Číslo karty", value: "4111 •••• •••• 1234" },
        { label: "Platnost", value: "12/28" },
        { label: "CVC kód", value: "•••" }
      ],
      button: "Zaplatit 199 Kč",
      footer: "Bezpečná platba ✔ Ověřený obchod ✔"
    },
    explanation: "Adresa začíná „www.rychloshop.cz“, ale skutečná doména je cz-vyprodej.shop – celé „rychloshop.cz“ je jen subdoména. Nereálná sleva (−93 %), odpočet času a „poslední kusy“ jsou typické triky falešných e-shopů. Nápisy „Ověřený obchod ✔“ si může napsat kdokoliv. Peníze by zmizely a sluchátka by nikdy nepřišla."
  },

  {
    id: "banka-prava",
    fake: false,
    url: "https://www.bankaplus.cz/prihlaseni",
    context: "Otevřel sis internetové bankovnictví přes záložku, kterou máš uloženou v prohlížeči.",
    tabTitle: "BankaPlus – Přihlášení",
    page: {
      brand: "BankaPlus",
      logo: "landmark",
      color: "#0f766e",
      heading: "Přihlášení do internetového bankovnictví",
      fields: [
        { label: "Uživatelské jméno", value: "student2026" },
        { label: "Heslo", value: "••••••••••" }
      ],
      button: "Přihlásit se",
      footer: "© BankaPlus a.s. – Všechna práva vyhrazena"
    },
    explanation: "Doména je bankaplus.cz – přesně ta, kterou banka používá. Stránku jsi otevřel ze své záložky, ne přes odkaz v e-mailu, a stránka chce jen jméno a heslo (žádné číslo karty). Takhle se do banky přihlašuj vždycky."
  }
];