// Úkoly závěrečné výzvy
// type: email | url | sms | password | situation
// answers: vlastní odpovědi (když chybí, použije se „Podvod“ / „V pořádku“)
// correct: index správné odpovědi (0 = první)

export const ITEMS = [
  {
    type: "email",
    short: "E-mail od „BankaPlus“",
    prompt: "Ráno ti přijde tento e-mail. Je to podvod?",
    content: {
      fromName: "BankaPlus",
      fromAddress: "info@bankaplus.cz-ucet.com",
      subject: "Neobvyklé přihlášení – ověřte svůj účet",
      preview: "Zaznamenali jsme přihlášení z neznámého zařízení. Pokud účet neověříte do 12 hodin, bude zablokován. Ověřit zde →"
    },
    correct: 0,
    explanation: "Doména odesílatele je cz-ucet.com, ne bankaplus.cz – „bankaplus.cz“ je jen na začátku, aby tě zmátlo. K tomu časový nátlak a výhrůžka zablokováním."
  },
  {
    type: "url",
    short: "Školní pošta",
    prompt: "Chceš si zkontrolovat školní poštu a adresu jsi napsal sám. Je v pořádku?",
    content: { url: "https://posta.skola-priklad.cz/login" },
    correct: 1,
    explanation: "Hlavní doména je skola-priklad.cz – tvoje škola. „posta“ je jen subdoména a adresu jsi navíc napsal sám."
  },
  {
    type: "sms",
    short: "„Táta“ z nového čísla",
    prompt: "Z neznámého čísla ti přijde SMS. Je to podvod?",
    content: {
      sender: "+420 731 555 019",
      text: "Ahoj, tady táta 🙂 Rozbil se mi mobil, tohle je nové číslo. Potřeboval bych rychle poslat 3 000 Kč, večer ti to vrátím. Hlavně mi nevolej, jsem na poradě."
    },
    correct: 0,
    explanation: "Nové číslo + žádost o peníze + „nevolej mi“ = podvod „Ahoj mami/tati“. Vždy zavolej na staré číslo, které znáš."
  },
  {
    type: "password",
    short: "Silnější heslo",
    prompt: "Které heslo je silnější?",
    content: { a: "Liverpool2010", b: "tri-zelene-zidle-v-kuchyni" },
    answers: ["Heslo A", "Heslo B"],
    correct: 1,
    time: 25,
    explanation: "Oblíbený klub + rok se dá snadno uhodnout. Dlouhá fráze z pěti slov vydrží řádově déle."
  },
  {
    type: "situation",
    short: "Hlasování v soutěži",
    prompt: "Co uděláš?",
    content: {
      icon: "message",
      text: "Kamarádka ti na síti Kamarádi napíše: „Prosím hlasuj pro mě v soutěži! Stačí se přihlásit tady 👉 kamaradi-hlasovani.cz“. Stránka vypadá přesně jako přihlášení do Kamarádů."
    },
    answers: [
      "Přihlásím se, je to přece kamarádka",
      "Nepřihlásím se a kamarádce napíšu nebo zavolám jinou cestou",
      "Přihlásím se a potom si hned změním heslo"
    ],
    correct: 1,
    time: 25,
    explanation: "Klasický podvod s hlasováním – účet kamarádky už nejspíš ovládá útočník a teď sbírá další hesla. Doména kamaradi-hlasovani.cz nepatří síti Kamarádi."
  },
  {
    type: "email",
    short: "Úkol od učitelky",
    prompt: "Přijde ti e-mail od učitelky. Je v pořádku?",
    content: {
      fromName: "Mgr. Jana Nováková",
      fromAddress: "jana.novakova@skola-priklad.cz",
      subject: "Úkol na pondělí",
      preview: "Dobrý den, v příloze posílám zadání úkolu z matematiky na pondělí. Hezký víkend, J. Nováková",
      attachment: "ukol_matematika.pdf"
    },
    correct: 1,
    explanation: "Školní doména, věcný obsah bez nátlaku a obyčejná příloha .pdf. Tady je všechno v pořádku."
  },
  {
    type: "file",
    short: "Soubor „smlouva“",
    prompt: "Ve Stažených souborech je příloha z e-mailu od neznámé firmy. Je soubor bezpečný?",
    content: { name: "smlouva_k_podpisu.docx.exe", meta: "Typ: Aplikace · 3,4 MB · příloha e-mailu od neznámého odesílatele" },
    correct: 0,
    explanation: "Soubor končí na .exe – je to program, ne dokument. Dvojitá přípona „.docx.exe“ má zakrýt, že jde o program. Nespouštět, smazat a e-mail nahlásit."
  },
  {
    type: "url",
    short: "Košík v RychloShopu",
    prompt: "Klikl jsi na „Dokončit objednávku“ v e-mailu. Je adresa v pořádku?",
    content: { url: "https://www.rychIoshop.cz/kosik" },
    correct: 0,
    explanation: "Podívej se pozorně: „rychIoshop“ – místo malého „l“ je tam velké „I“. V mnoha písmech vypadají skoro stejně! Odkazy z e-mailů radši neotvírej a adresu napiš ručně."
  },
  {
    type: "sms",
    short: "Kód pro obnovení hesla",
    prompt: "O obnovení hesla jsi nežádal. Co uděláš?",
    content: {
      sender: "Kamarádi",
      text: "Váš kód pro obnovení hesla je 731904. Pokud jste o obnovení nežádali, nic nedělejte a kód nikomu nesdělujte."
    },
    answers: [
      "Přepošlu kód tomu, kdo mi o něj napíše",
      "Kód nikomu nedám a pro jistotu si změním heslo",
      "Odepíšu na SMS, že jsem o nic nežádal"
    ],
    correct: 1,
    time: 25,
    explanation: "Někdo se nejspíš snaží dostat do tvého účtu. Kód nikomu nedávej, změň si heslo a zapni si dvoufázové ověření."
  },
  {
    type: "url",
    short: "E-shop s levným telefonem",
    prompt: "Kamarád ti poslal odkaz na telefon za 3 990 Kč místo 19 990 Kč. Platit jde jen převodem předem a obchod nemá uvedené IČO. Je v pořádku?",
    content: { url: "https://mobily-vyprodej24.shop/nova-x" },
    correct: 0,
    time: 25,
    explanation: "Sleva 80 %, platba jen převodem předem a chybějící údaje o firmě jsou tři varovné signály najednou. Typický falešný e-shop – peníze by zmizely a telefon by nepřišel."
  },
  {
    type: "email",
    short: "Předplatné StreamPlus",
    prompt: "Přijde ti e-mail od streamovací služby. Je to podvod?",
    content: {
      fromName: "StreamPlus",
      fromAddress: "podpora@streamplus-billing.net",
      subject: "Platba se nezdařila – předplatné bude zrušeno",
      preview: "Vaši poslední platbu se nepodařilo zpracovat. Aktualizujte platební údaje do 24 hodin, jinak bude účet zrušen. Aktualizovat →"
    },
    correct: 0,
    explanation: "Doména streamplus-billing.net nepatří službě, je tu nátlak „do 24 hodin“ a žádost o platební údaje přes odkaz. Platby vždy kontroluj přímo v aplikaci."
  },
  {
    type: "password",
    short: "Silnější heslo",
    prompt: "Které heslo je silnější?",
    content: { a: "Qwertz123!", b: "J7#kpL2!xQ" },
    answers: ["Heslo A", "Heslo B"],
    correct: 1,
    time: 25,
    explanation: "„Qwertz123!“ je řada z klávesnice + „123“ + vykřičník – přesně to útočníci zkoušejí mezi prvními. Náhodných 10 znaků je mnohem silnějších."
  },
  {
    type: "situation",
    short: "Telefonát „z banky“",
    prompt: "Co uděláš?",
    content: {
      icon: "phone",
      text: "Volá ti „technik z BankaPlus“: na tvém účtu je podezřelá platba. Aby ji mohl zrušit, máš mu nadiktovat kód, který ti teď přijde SMS."
    },
    answers: [
      "Nadiktuji mu kód, ať platbu zruší",
      "Zavěsím a zavolám do banky sám na oficiální číslo",
      "Řeknu mu jen polovinu kódu"
    ],
    correct: 1,
    time: 25,
    explanation: "Banka po tobě nikdy nechce kódy z SMS ani hesla. Ten kód by ve skutečnosti potvrdil platbu podvodníkovi. Zavěs a zavolej bance sám na číslo z jejího webu nebo z karty."
  },
  {
    type: "situation",
    short: "QR kód na automatu",
    prompt: "Co uděláš?",
    content: {
      icon: "qr",
      text: "Na automatu na jízdenky je nalepená nálepka s QR kódem „Plať rychle kartou“. Po naskenování se otevře stránka jizdenky-rychle-platba.com."
    },
    answers: [
      "Zaplatím přes odkaz z QR kódu",
      "Koupím jízdenku přímo v automatu nebo v oficiální aplikaci dopravce",
      "Pošlu odkaz kamarádům, ať to taky využijí"
    ],
    correct: 1,
    time: 25,
    explanation: "Nalepený QR kód, který vede na cizí doménu, je typický „quishing“. Podvodníci tak sbírají údaje z karet. Plať přímo v automatu nebo v oficiální aplikaci."
  },
  {
    type: "url",
    short: "Internetové bankovnictví",
    prompt: "Otevřel sis bankovnictví ze své záložky. Je adresa v pořádku?",
    content: { url: "https://ib.bankaplus.cz/prihlaseni" },
    correct: 1,
    explanation: "Hlavní doména je bankaplus.cz – pravá banka. „ib“ (internetové bankovnictví) je jen subdoména."
  }
];