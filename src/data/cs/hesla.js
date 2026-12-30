export const PHRASE_EXAMPLE = "modry-slon-tanci-na-strese";

export const SAMPLES = ["heslo123", "Pepa2008!", "P@ssw0rd", "kocka pes strom auto", "modry-slon-tanci-na-strese"];

export const CHALLENGES = [
  {
    id: "rok",
    level: 1,
    title: "Rozcvička",
    text: "Vytvoř heslo, jehož prolomení by trvalo aspoň 1 rok.",
    points: 1
  },
  {
    id: "pevnost",
    level: 2,
    title: "Pevnost",
    text: "Heslo, které vydrží aspoň 1 000 let a má aspoň 3 druhy znaků (malá, velká, číslice, symboly).",
    points: 2
  },
  {
    id: "fraze",
    level: 3,
    title: "Heslová fráze",
    text: "Aspoň 4 slova oddělená mezerou, pomlčkou nebo tečkou, celkem aspoň 20 znaků a odolnost aspoň 1 milion let.",
    points: 2
  }
];

export const PAIRS = [
  {
    a: "kocicka123",
    b: "kocicka-jede-na-kole",
    stronger: "b",
    explanation: "Obě začínají stejným slovem, ale fráze ze čtyř slov je mnohem delší. „123“ na konci je přesně to, co útočník zkusí jako první."
  },
  {
    a: "zluty.hrnek.plave",
    b: "P@ssw0rd!",
    stronger: "a",
    explanation: "„P@ssw0rd!“ je jen slovo password se zaměněnými písmeny. Programy útočníků tyhle záměny znají a zkoušejí je automaticky. Tři obyčejná slova s tečkami jsou dlouhá a nepředvídatelná."
  },
  {
    a: "Adam2009",
    b: "vK9#qL2m",
    stronger: "b",
    explanation: "Jméno + rok narození je jedna z prvních věcí, které útočník zkusí – často je najde i na tvém Instagramu. Náhodných 8 znaků je mnohem silnějších."
  },
  {
    a: "qwertzuiop",
    b: "s7Rk!p",
    stronger: "b",
    explanation: "„qwertzuiop“ je jen horní řada klávesnice. Vypadá dlouze, ale je v každém slovníku hesel. I krátké náhodné heslo je silnější – i když by pořád mohlo být delší!"
  },
  {
    a: "mojeoblibenapizza",
    b: "Sparta1893",
    stronger: "a",
    explanation: "Oblíbený klub a rok jeho založení se dají snadno uhodnout. Dlouhá fráze z obyčejných slov vydrží řádově déle."
  }
];

export const MYTHS = [
  {
    statement: "Když mám jedno opravdu silné heslo, můžu ho používat všude.",
    truth: false,
    explanation: "Mýtus. Když jedna služba unikne (a to se stává často), útočníci zkusí stejný e-mail a heslo na všech ostatních službách. Každý účet by měl mít jiné heslo."
  },
  {
    statement: "Heslo z několika obyčejných slov může být silnější než krátké heslo plné speciálních znaků.",
    truth: true,
    explanation: "Pravda. Nejdůležitější je délka. Fráze jako „modry-slon-tanci-na-strese“ je dlouhá, dá se zapamatovat a útočník ji jen tak neuhodne."
  },
  {
    statement: "„Pepa2008!“ je bezpečné heslo, protože má velké písmeno, číslo i speciální znak.",
    truth: false,
    explanation: "Mýtus. Jméno + rok + vykřičník na konci je přesně vzor, který útočníci zkoušejí jako první. Splnit pravidla ještě neznamená mít silné heslo."
  },
  {
    statement: "Dvoufázové ověření (kód v mobilu) ochrání účet, i když útočník zná moje heslo.",
    truth: true,
    explanation: "Pravda – bez tvého telefonu útočník přihlášení nedokončí. Pozor ale: ten kód nikdy nikomu nediktuj, ani „podpoře“, která ti zavolá."
  },
  {
    statement: "Správce hesel (password manager) je dobrý způsob, jak mít všude jiné silné heslo.",
    truth: true,
    explanation: "Pravda. Správce hesel vygeneruje a zapamatuje silná hesla za tebe – ty si pamatuješ jen jedno hlavní heslo. Je to mnohem bezpečnější než jedno heslo všude."
  }
];