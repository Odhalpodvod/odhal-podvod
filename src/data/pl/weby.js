export const WEB_INTRO = {
  main: "pewnybank.pl",
  path: "/logowanie",
  tlds: ".pl, .com…",
  fakeUrl: "pewnybank.pl.weryfikacja-konta.com",
  fakeOwner: "weryfikacja-konta.com",
  typo1: "szybkisk1ep.pl",
  typo2: "szybkap0czta.pl"
};

export const SITES = [
  {
    id: "banka-falesna",
    fake: true,
    url: "https://pewnybank.pl.weryfikacja-konta.com/logowanie",
    context: "Dostałeś e-mail od „PewnyBank”, że musisz zweryfikować konto. Kliknąłeś link w e-mailu i otworzyła się ta strona.",
    tabTitle: "PewnyBank – Logowanie",
    page: {
      brand: "PewnyBank",
      logo: "landmark",
      color: "#0f766e",
      heading: "Logowanie do bankowości internetowej",
      notice: "Twoje konto zostało tymczasowo ograniczone. Aby przywrócić dostęp, potwierdź swoje dane.",
      fields: [
        { label: "Identyfikator", value: "uczen2026" },
        { label: "Hasło", value: "••••••••••" },
        { label: "Numer karty płatniczej", value: "4111 •••• •••• 1234" }
      ],
      button: "Zaloguj się i potwierdź",
      footer: "© PewnyBank S.A. – Wszelkie prawa zastrzeżone"
    },
    explanation: "Strona wygląda dokładnie jak bank, ale należy do domeny weryfikacja-konta.com. „pewnybank.pl” jest na początku tylko jako subdomena, żeby cię zmylić. Kłódka jest, bo HTTPS załatwi sobie też oszust. Do tego bank nigdy nie prosi o numer karty przy logowaniu."
  },

  {
    id: "skola-prava",
    fake: false,
    url: "https://poczta.szkola-przyklad.pl/logowanie",
    context: "Chcesz sprawdzić szkolną pocztę. Adres wpisałeś sam w przeglądarce.",
    tabTitle: "Poczta szkolna – Logowanie",
    page: {
      brand: "LO Przykładowe – Poczta szkolna",
      logo: "graduation",
      color: "#1d4ed8",
      heading: "Logowanie do poczty szkolnej",
      fields: [
        { label: "Szkolny e-mail", value: "uczen@szkola-przyklad.pl" },
        { label: "Hasło", value: "••••••••••" }
      ],
      button: "Zaloguj się",
      footer: "LO Przykładowe · Dział IT"
    },
    explanation: "Strona należy do domeny szkola-przyklad.pl – czyli do twojej szkoły. „poczta” to tylko subdomena, którą szkoła sama utworzyła. Do tego adres wpisałeś sam, nie przyszedł w podejrzanej wiadomości. Tutaj logowanie jest w porządku."
  },

  {
    id: "shop-preklep",
    fake: true,
    url: "http://www.szybkisk1ep.pl/logowanie",
    context: "Szukałeś w internecie SzybkiegoSklepu i kliknąłeś pierwszy wynik, który był oznaczony jako reklama.",
    tabTitle: "SzybkiSklep – Moje konto",
    page: {
      brand: "SzybkiSklep",
      logo: "cart",
      color: "#ea580c",
      heading: "Zaloguj się do swojego konta",
      fields: [
        { label: "E-mail", value: "uczen@poczta.pl" },
        { label: "Hasło", value: "••••••••••" }
      ],
      button: "Zaloguj się",
      footer: "SzybkiSklep – kupuj szybko i korzystnie"
    },
    explanation: "Przyjrzyj się dokładnie: szybkisk1ep – zamiast litery „l” jest jedynka. To tak zwany typosquatting (wykorzystanie literówki). Strona nie ma też HTTPS – przeglądarka pokazuje „Niezabezpieczona”. Reklamy w wyszukiwarce czasem prowadzą do fałszywych stron, dlatego lepiej wpisywać adres samodzielnie albo używać zakładki."
  },

  {
    id: "kamaradi-prava",
    fake: false,
    url: "https://login.konta.kumple.pl/weryfikacja",
    context: "Wpisałeś w przeglądarce kumple.pl (twój portal społecznościowy) i kliknąłeś „Zaloguj”. Strona przekierowała cię tutaj.",
    tabTitle: "Kumple – Logowanie",
    page: {
      brand: "Kumple",
      logo: "message",
      color: "#7c3aed",
      heading: "Zaloguj się do swojego konta",
      fields: [
        { label: "Pseudonim lub e-mail", value: "uczen2026" },
        { label: "Hasło", value: "••••••••••" }
      ],
      button: "Zaloguj się",
      footer: "Kumple © 2026"
    },
    explanation: "Adres jest długi i może wyglądać podejrzanie, ale domena główna to kumple.pl. „login.konta” to tylko subdomeny, które utworzył sam portal Kumple. Do tego trafiłeś tu z adresu, który wpisałeś sam. Długość adresu nie ma znaczenia – liczy się domena główna."
  },

  {
    id: "vyprodej-falesny",
    fake: true,
    url: "https://www.szybkisklep.pl-wyprzedaz.shop/black-friday",
    context: "W mediach społecznościowych zobaczyłeś reklamę: „Black Friday w SzybkimSklepie – słuchawki za 49 zł zamiast 699 zł!” Kliknąłeś ją.",
    tabTitle: "SzybkiSklep – BLACK FRIDAY −93 %",
    page: {
      brand: "SzybkiSklep – BLACK FRIDAY",
      logo: "cart",
      color: "#ea580c",
      heading: "Dokończ zamówienie: słuchawki Pro X za 49 zł (−93 %)",
      notice: "Oferta kończy się za 04:59! Zostały ostatnie 3 sztuki!",
      fields: [
        { label: "Imię i nazwisko na karcie", value: "Jan Uczeń" },
        { label: "Numer karty", value: "4111 •••• •••• 1234" },
        { label: "Data ważności", value: "12/28" },
        { label: "Kod CVC", value: "•••" }
      ],
      button: "Zapłać 49 zł",
      footer: "Bezpieczna płatność ✔ Zweryfikowany sklep ✔"
    },
    explanation: "Adres zaczyna się od „www.szybkisklep.pl”, ale prawdziwa domena to pl-wyprzedaz.shop – całe „szybkisklep.pl” to tylko subdomena. Nierealny rabat (−93 %), odliczanie czasu i „ostatnie sztuki” to typowe sztuczki fałszywych sklepów. Napis „Zweryfikowany sklep ✔” może sobie napisać każdy. Pieniądze by zniknęły, a słuchawki nigdy by nie przyszły."
  },

  {
    id: "banka-prava",
    fake: false,
    url: "https://www.pewnybank.pl/logowanie",
    context: "Otworzyłeś bankowość internetową przez zakładkę zapisaną w przeglądarce.",
    tabTitle: "PewnyBank – Logowanie",
    page: {
      brand: "PewnyBank",
      logo: "landmark",
      color: "#0f766e",
      heading: "Logowanie do bankowości internetowej",
      fields: [
        { label: "Identyfikator", value: "uczen2026" },
        { label: "Hasło", value: "••••••••••" }
      ],
      button: "Zaloguj się",
      footer: "© PewnyBank S.A. – Wszelkie prawa zastrzeżone"
    },
    explanation: "Domena to pewnybank.pl – dokładnie ta, której bank używa. Stronę otworzyłeś ze swojej zakładki, a nie przez link w e-mailu, i strona chce tylko identyfikatora i hasła (żadnego numeru karty). Tak loguj się do banku zawsze."
  }
];
