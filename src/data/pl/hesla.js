export const PHRASE_EXAMPLE = "niebieski-slon-tanczy-na-dachu";

export const SAMPLES = ["haslo123", "Kuba2008!", "P@ssw0rd", "kot pies drzewo auto", "niebieski-slon-tanczy-na-dachu"];

export const CHALLENGES = [
  {
    id: "rok",
    level: 1,
    title: "Rozgrzewka",
    text: "Utwórz hasło, którego złamanie zajęłoby co najmniej 1 rok.",
    points: 1
  },
  {
    id: "pevnost",
    level: 2,
    title: "Twierdza",
    text: "Hasło, które wytrzyma co najmniej 1000 lat i ma co najmniej 3 rodzaje znaków (małe, wielkie litery, cyfry, symbole).",
    points: 2
  },
  {
    id: "fraze",
    level: 3,
    title: "Fraza hasłowa",
    text: "Co najmniej 4 słowa oddzielone spacją, myślnikiem lub kropką, łącznie co najmniej 20 znaków i odporność na co najmniej 1 milion lat.",
    points: 2
  }
];

export const PAIRS = [
  {
    a: "kotek123",
    b: "kotek-jedzie-na-rowerze",
    stronger: "b",
    explanation: "Oba zaczynają się tym samym słowem, ale fraza z czterech słów jest dużo dłuższa. „123” na końcu to dokładnie to, co atakujący sprawdzi jako pierwsze."
  },
  {
    a: "zolty.kubek.plywa",
    b: "P@ssw0rd!",
    stronger: "a",
    explanation: "„P@ssw0rd!” to tylko słowo password z podmienionymi literami. Programy atakujących znają te zamiany i sprawdzają je automatycznie. Trzy zwykłe słowa z kropkami są długie i nieprzewidywalne."
  },
  {
    a: "Kuba2009",
    b: "vK9#qL2m",
    stronger: "b",
    explanation: "Imię + rok urodzenia to jedna z pierwszych rzeczy, które atakujący sprawdzi – często znajdzie je nawet na twoim Instagramie. 8 losowych znaków jest dużo silniejsze."
  },
  {
    a: "qwertyuiop",
    b: "s7Rk!p",
    stronger: "b",
    explanation: "„qwertyuiop” to tylko górny rząd klawiatury. Wygląda na długie, ale jest w każdym słowniku haseł. Nawet krótkie losowe hasło jest silniejsze – choć wciąż mogłoby być dłuższe!"
  },
  {
    a: "mojaulubionapizza",
    b: "Legia1916",
    stronger: "a",
    explanation: "Ulubiony klub i rok jego założenia łatwo odgadnąć. Długa fraza ze zwykłych słów wytrzyma o rzędy wielkości dłużej."
  }
];

export const MYTHS = [
  {
    statement: "Jeśli mam jedno naprawdę silne hasło, mogę go używać wszędzie.",
    truth: false,
    explanation: "Mit. Gdy z jednej usługi wyciekną dane (a zdarza się to często), atakujący sprawdzą ten sam e-mail i hasło we wszystkich innych usługach. Każde konto powinno mieć inne hasło."
  },
  {
    statement: "Hasło z kilku zwykłych słów może być silniejsze niż krótkie hasło pełne znaków specjalnych.",
    truth: true,
    explanation: "Prawda. Najważniejsza jest długość. Fraza taka jak „niebieski-slon-tanczy-na-dachu” jest długa, łatwo ją zapamiętać, a atakujący jej tak po prostu nie odgadnie."
  },
  {
    statement: "„Kuba2008!” to bezpieczne hasło, bo ma wielką literę, cyfrę i znak specjalny.",
    truth: false,
    explanation: "Mit. Imię + rok + wykrzyknik na końcu to dokładnie ten wzorzec, który atakujący sprawdzają jako pierwszy. Spełnienie zasad to jeszcze nie silne hasło."
  },
  {
    statement: "Weryfikacja dwuetapowa (kod w telefonie) chroni konto, nawet jeśli atakujący zna moje hasło.",
    truth: true,
    explanation: "Prawda – bez twojego telefonu atakujący nie dokończy logowania. Uwaga jednak: tego kodu nigdy nikomu nie podawaj, nawet „pomocy technicznej”, która do ciebie zadzwoni."
  },
  {
    statement: "Menedżer haseł to dobry sposób, żeby wszędzie mieć inne silne hasło.",
    truth: true,
    explanation: "Prawda. Menedżer haseł wygeneruje i zapamięta silne hasła za ciebie – ty pamiętasz tylko jedno hasło główne. To dużo bezpieczniejsze niż jedno hasło wszędzie."
  }
];
