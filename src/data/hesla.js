// Nejpoužívanější hesla (ukázka – skutečné seznamy mají miliony položek)
export const COMMON_PASSWORDS = [
  "123456", "123456789", "12345678", "12345", "1234567", "1234", "111111", "000000",
  "123123", "654321", "password", "password1", "password123", "heslo", "heslo1", "heslo123",
  "qwerty", "qwertz", "qwerty123", "qwertz123", "qwertzuiop", "abc123", "iloveyou",
  "admin", "admin123", "welcome", "monkey", "dragon", "letmein", "football", "sunshine",
  "princess", "superman", "1q2w3e4r", "aa123456", "ahoj", "ahoj123", "martin", "lucie",
  "sparta", "slavia", "matrix", "minecraft"
];

// Běžná slova, jména, kluby a hry, které útočníci zkoušejí
export const COMMON_WORDS = [
  "password", "heslo", "admin", "ahoj", "laska", "love", "kocka", "kocicka", "pejsek", "pes",
  "praha", "brno", "ostrava", "sparta", "slavia", "banik", "skola", "jaro", "leto", "zima",
  "podzim", "petr", "pavel", "jana", "tomas", "martin", "lucie", "michal", "honza", "karel",
  "pepa", "jakub", "adam", "tereza", "katka", "anna", "david", "lukas", "filip", "nikola",
  "qwerty", "qwertz", "iloveyou", "welcome", "dragon", "monkey", "master", "football",
  "fotbal", "hokej", "sunshine", "princess", "superman", "batman", "minecraft", "fortnite",
  "pokemon", "roblox", "google", "facebook", "instagram", "tiktok", "netflix", "matrix"
];

// Řady znaků na klávesnici a v abecedě
export const KEYBOARD_SEQUENCES = [
  "qwertzuiop", "qwertyuiop", "asdfghjkl", "yxcvbnm", "zxcvbnm",
  "1234567890", "0987654321", "abcdefghijklmnopqrstuvwxyz"
];

// Ukázková hesla k vyzkoušení
export const SAMPLES = ["heslo123", "Pepa2008!", "P@ssw0rd", "kocka pes strom auto", "modry-slon-tanci-na-strese"];

// Výzvy v laboratoři – check dostane výsledek analýzy hesla
export const CHALLENGES = [
  {
    id: "rok",
    level: 1,
    title: "Rozcvička",
    text: "Vytvoř heslo, jehož prolomení by trvalo aspoň 1 rok.",
    points: 1,
    check: a => a.years >= 1
  },
  {
    id: "pevnost",
    level: 2,
    title: "Pevnost",
    text: "Heslo, které vydrží aspoň 1 000 let a má aspoň 3 druhy znaků (malá, velká, číslice, symboly).",
    points: 2,
    check: a => a.years >= 1000 && a.types >= 3
  },
  {
    id: "fraze",
    level: 3,
    title: "Heslová fráze",
    text: "Aspoň 4 slova oddělená mezerou, pomlčkou nebo tečkou, celkem aspoň 20 znaků a odolnost aspoň 1 milion let.",
    points: 2,
    check: a => a.words >= 4 && a.length >= 20 && a.years >= 1e6
  }
];

// Které heslo je silnější? (stronger = "a" nebo "b")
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

// Pravda, nebo mýtus? (truth: true = pravda, false = mýtus)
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