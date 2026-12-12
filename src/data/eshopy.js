// Scénáře pro cvičení „Falešné e-shopy“
// fake: true = podvodný obchod, false = důvěryhodný
// flags = varovné signály, které má žák u podvodného obchodu najít (id ze SIGNALS)

export const SIGNALS = [
  { id: "price", label: "Nereálně nízká cena" },
  { id: "contact", label: "Chybí IČO, adresa nebo telefon" },
  { id: "payment", label: "Jen platba předem na účet nebo kryptoměnou" },
  { id: "reviews", label: "Podezřelé nebo žádné recenze" },
  { id: "age", label: "Web existuje jen krátce" },
  { id: "pressure", label: "Odpočet a tlak na rychlý nákup" }
];

export const SECTIONS = [
  { id: "contact", label: "Kontakt a firma", icon: "users" },
  { id: "payment", label: "Platba a doprava", icon: "creditCard" },
  { id: "reviews", label: "Recenze", icon: "star" },
  { id: "about", label: "O webu", icon: "info" }
];

export const SHOPS = [
  {
    id: "sneakerdeal",
    fake: true,
    context: "Na Instagramu ti vyskočila reklama na značkové tenisky za zlomek ceny. Klikl jsi na ni.",
    domain: "sneakerdeal-outlet.shop",
    name: "SneakerDeal",
    color: "#7c3aed",
    banner: "Mega výprodej končí za 09:59 – zbývají poslední kusy!",
    product: { name: "Tenisky Air Classic", price: 890, oldPrice: 3990 },
    sections: {
      contact: "Pouze kontaktní formulář. Na webu není uvedené IČO, adresa firmy ani telefon.",
      payment: "Platba pouze převodem předem na účet v zahraničí. Platba kartou ani dobírka nejsou možné.",
      reviews: [
        { name: "Jana", stars: 5, text: "Super obchod!!! Doporučuji 100%" },
        { name: "Petr", stars: 5, text: "Rychlé dodání, super!" },
        { name: "Klára", stars: 5, text: "Nejlepší obchod, super ceny!!!" }
      ],
      reviewsNote: "Všechny recenze jsou ze stejného dne a na nezávislých srovnávačích obchod vůbec není.",
      about: "Doména byla zaregistrovaná před 11 dny. Obchodní podmínky jsou krátké a strojově přeložené."
    },
    flags: ["price", "contact", "payment", "reviews", "age", "pressure"],
    explanation: "Tady se sešly skoro všechny varovné signály: sleva přes 75 %, žádné údaje o firmě, platba jen předem do zahraničí, recenze napsané v jeden den, web starý pár dní a odpočet, který tě má donutit nakoupit bez přemýšlení. Peníze by zmizely a tenisky by nikdy nepřišly."
  },

  {
    id: "rychloshop",
    fake: false,
    context: "Chceš si koupit sluchátka. Adresu RychloShopu znáš a už jsi tu několikrát nakupoval.",
    domain: "www.rychloshop.cz",
    name: "RychloShop",
    color: "#ea580c",
    product: { name: "Bezdrátová sluchátka SoundGo", price: 1990, oldPrice: 2290 },
    sections: {
      contact: "RychloShop s.r.o., IČO 27654321, Údolní 12, Brno. Zákaznická linka a e-mail, kamenná výdejna v Brně a v Praze.",
      payment: "Platba kartou, Apple Pay / Google Pay, dobírka i platba při osobním odběru. Vrácení zboží do 14 dnů.",
      reviews: [
        { name: "Martin", stars: 5, text: "Objednáno v pondělí, ve středu doma. Bez problémů." },
        { name: "Lucie", stars: 3, text: "Zboží v pořádku, ale kurýr přijel o den později." },
        { name: "Tomáš", stars: 4, text: "Reklamace vyřízená do týdne, spokojenost." }
      ],
      reviewsNote: "Hodnocení 4,6 z 5 z více než 2 000 recenzí na nezávislém srovnávači. Obchod odpovídá i na kritické recenze.",
      about: "Na trhu od roku 2012. Obchodní podmínky a reklamační řád jsou podrobné a česky."
    },
    flags: [],
    explanation: "Tohle je důvěryhodný obchod: kompletní údaje o firmě, víc způsobů platby včetně dobírky, normální sleva, dlouhá historie a recenze, mezi kterými jsou i kritické. Přesně tak vypadá obchod, kterému můžeš věřit."
  },

  {
    id: "elektromax",
    fake: true,
    context: "Ve facebookové skupině někdo sdílel odkaz: „Nový telefon za pětinu ceny, rychle, než to vyprodají!“",
    domain: "elektromax24.store",
    name: "ElektroMax24",
    color: "#0891b2",
    product: { name: "Telefon Nova X Pro 256 GB", price: 4990, oldPrice: 24990 },
    sections: {
      contact: "ElektroMax24, Václavské náměstí 1, Praha 1. Telefon +420 777 000 111.",
      payment: "Platba předem bankovním převodem nebo kryptoměnou (při platbě kryptem sleva 10 %). Dobírka není možná.",
      reviews: [],
      reviewsNote: "Na webu nejsou žádné recenze. Na nezávislém webu s recenzemi má obchod 2 hodnocení, obě s 1 hvězdou: „Zaplatil jsem a zboží nepřišlo.“",
      about: "Doména byla zaregistrovaná před 3 týdny."
    },
    flags: ["price", "payment", "reviews", "age"],
    explanation: "Kontakt tu sice je, ale adresu si může napsat kdokoliv. Rozhodující jsou ostatní signály: telefon za pětinu ceny, platba jen předem nebo kryptoměnou (peníze nejdou vrátit), negativní recenze jinde na internetu a web starý pár týdnů."
  },

  {
    id: "cajovna",
    fake: false,
    context: "Kamarádka ti doporučila malý e-shop s čajem, kde sama nakupuje. Adresu ti poslala.",
    domain: "www.cajovna-ulipy.cz",
    name: "Čajovna U Lípy",
    color: "#15803d",
    product: { name: "Zelený čaj Sencha, 100 g", price: 189, oldPrice: null },
    sections: {
      contact: "Čajovna U Lípy, Jana Lipová, IČO 04512378, Masarykova 5, Olomouc. Telefon a e-mail, kamenná čajovna s otevírací dobou.",
      payment: "Platba kartou, bankovním převodem nebo na dobírku. Osobní odběr v čajovně.",
      reviews: [
        { name: "Eva", stars: 5, text: "Výborný čaj, balíček přišel i s ručně psaným lístkem." },
        { name: "Ondřej", stars: 4, text: "Kvalitní čaj, jen doprava trvala 4 dny." }
      ],
      reviewsNote: "Recenzí je jen pár, ale jsou různé, konkrétní a z různých měsíců. Malý obchod nemá tisíce hodnocení.",
      about: "E-shop funguje od roku 2016 jako doplněk kamenné čajovny."
    },
    flags: [],
    explanation: "Malý obchod s málo recenzemi může být úplně v pořádku. Má kompletní údaje o majitelce i kamennou prodejnu, normální ceny, víc způsobů platby a funguje roky. Málo recenzí samo o sobě není varovný signál – podezřelé jsou hlavně recenze, které vypadají vymyšleně."
  },

  {
    id: "modastyle",
    fake: true,
    context: "Při hledání zimní bundy ti vyhledávač ukázal reklamu na e-shop, který jsi nikdy předtím neviděl.",
    domain: "modastyle-sale.com",
    name: "ModaStyle",
    color: "#db2777",
    banner: "37 lidí si právě prohlíží tento produkt. Zbývají poslední 2 kusy!",
    product: { name: "Zimní bunda Nordic", price: 1690, oldPrice: 1990 },
    sections: {
      contact: "Pouze e-mail info@modastyle-sale.com. Firma, IČO ani adresa nejsou nikde uvedené.",
      payment: "Platba kartou nebo na dobírku.",
      reviews: [
        { name: "Anna K.", stars: 5, text: "Úžasná kvalita, úžasná cena, úžasný obchod!" },
        { name: "Pavel M.", stars: 5, text: "Úžasná bunda, úžasně rychlé dodání!" },
        { name: "Jitka S.", stars: 5, text: "Úžasné! Určitě objednám znovu, úžasné ceny!" }
      ],
      reviewsNote: "Na webu je 120 recenzí, všechny s 5 hvězdami, psané stejným stylem a většina ze stejného dne.",
      about: "Doména existuje 2 měsíce. V obchodních podmínkách je omylem uvedený název úplně jiného obchodu."
    },
    flags: ["contact", "reviews", "age", "pressure"],
    explanation: "Tenhle obchod je zrádný – cena vypadá normálně a jde platit kartou i na dobírku. Prozradí ho ale chybějící údaje o firmě, recenze psané jednou rukou, krátká historie, zkopírované obchodní podmínky a falešné „37 lidí si právě prohlíží“. Takové obchody často posílají levné napodobeniny nebo nic."
  }
];
