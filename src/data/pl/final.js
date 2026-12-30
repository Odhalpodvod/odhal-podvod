export const ITEMS = [
  {
    type: "email",
    short: "E-mail od „PewnyBank”",
    prompt: "Rano przychodzi do ciebie taki e-mail. Czy to oszustwo?",
    content: {
      fromName: "PewnyBank",
      fromAddress: "info@pewnybank.pl-konto.com",
      subject: "Nietypowe logowanie – zweryfikuj swoje konto",
      preview: "Wykryliśmy logowanie z nieznanego urządzenia. Jeśli nie zweryfikujesz konta w ciągu 12 godzin, zostanie zablokowane. Zweryfikuj tutaj →"
    },
    correct: 0,
    explanation: "Domena nadawcy to pl-konto.com, a nie pewnybank.pl – „pewnybank.pl” jest tylko na początku, żeby cię zmylić. Do tego presja czasu i groźba blokady."
  },
  {
    type: "url",
    short: "Poczta szkolna",
    prompt: "Chcesz sprawdzić szkolną pocztę i adres wpisałeś sam. Czy jest w porządku?",
    content: { url: "https://poczta.szkola-przyklad.pl/login" },
    correct: 1,
    explanation: "Domena główna to szkola-przyklad.pl – twoja szkoła. „poczta” to tylko subdomena, a do tego adres wpisałeś sam."
  },
  {
    type: "sms",
    short: "„Tata” z nowego numeru",
    prompt: "Z nieznanego numeru przychodzi SMS. Czy to oszustwo?",
    content: {
      sender: "+48 731 555 019",
      text: "Cześć, tu tata 🙂 Zepsuł mi się telefon, to nowy numer. Potrzebuję, żebyś szybko przelał mi 500 zł, wieczorem ci oddam. Tylko nie dzwoń, jestem na zebraniu."
    },
    correct: 0,
    explanation: "Nowy numer + prośba o pieniądze + „nie dzwoń” = oszustwo „na dziecko” w wersji „cześć, mamo/tato”. Zawsze zadzwoń na stary numer, który znasz."
  },
  {
    type: "password",
    short: "Silniejsze hasło",
    prompt: "Które hasło jest silniejsze?",
    content: { a: "Legia2010", b: "trzy-zielone-krzesla-w-kuchni" },
    answers: ["Hasło A", "Hasło B"],
    correct: 1,
    time: 25,
    explanation: "Ulubiony klub + rok łatwo odgadnąć. Długa fraza z pięciu słów wytrzyma o rzędy wielkości dłużej."
  },
  {
    type: "situation",
    short: "Głosowanie w konkursie",
    prompt: "Co zrobisz?",
    content: {
      icon: "message",
      text: "Koleżanka pisze do ciebie w Kumplach: „Proszę, zagłosuj na mnie w konkursie! Wystarczy się zalogować tutaj 👉 kumple-glosowanie.pl”. Strona wygląda dokładnie jak logowanie do Kumpli."
    },
    answers: [
      "Zaloguję się, to przecież koleżanka",
      "Nie zaloguję się i skontaktuję się z koleżanką inną drogą",
      "Zaloguję się, a potem od razu zmienię hasło"
    ],
    correct: 1,
    time: 25,
    explanation: "Klasyczne oszustwo „na głosowanie” – kontem koleżanki najpewniej rządzi już oszust i teraz zbiera kolejne hasła. Domena kumple-glosowanie.pl nie należy do portalu Kumple."
  },
  {
    type: "email",
    short: "Zadanie od nauczycielki",
    prompt: "Przychodzi do ciebie e-mail od nauczycielki. Czy jest w porządku?",
    content: {
      fromName: "mgr Anna Nowak",
      fromAddress: "anna.nowak@szkola-przyklad.pl",
      subject: "Zadanie na poniedziałek",
      preview: "Dzień dobry, w załączniku przesyłam zadanie z matematyki na poniedziałek. Miłego weekendu, A. Nowak",
      attachment: "zadanie_matematyka.pdf"
    },
    correct: 1,
    explanation: "Szkolna domena, rzeczowa treść bez presji i zwykły załącznik .pdf. Tutaj wszystko jest w porządku."
  },
  {
    type: "file",
    short: "Plik „umowa”",
    prompt: "W Pobranych jest załącznik z e-maila od nieznanej firmy. Czy plik jest bezpieczny?",
    content: { name: "umowa_do_podpisu.docx.exe", meta: "Typ: Aplikacja · 3,4 MB · załącznik e-maila od nieznanego nadawcy" },
    correct: 0,
    explanation: "Plik kończy się na .exe – to program, a nie dokument. Podwójne rozszerzenie „.docx.exe” ma ukryć, że to program. Nie uruchamiaj, usuń, a e-mail zgłoś."
  },
  {
    type: "url",
    short: "Koszyk w SzybkimSklepie",
    prompt: "Kliknąłeś „Dokończ zamówienie” w e-mailu. Czy adres jest w porządku?",
    content: { url: "https://www.szybkiskIep.pl/koszyk" },
    correct: 0,
    explanation: "Przyjrzyj się dokładnie: „szybkiskIep” – zamiast małego „l” jest wielkie „I”. W wielu czcionkach wyglądają prawie tak samo! Linków z e-maili lepiej nie otwieraj i wpisz adres ręcznie."
  },
  {
    type: "sms",
    short: "Kod do resetu hasła",
    prompt: "Nie prosiłeś o reset hasła. Co zrobisz?",
    content: {
      sender: "Kumple",
      text: "Twój kod do resetu hasła to 731904. Jeśli nie prosiłeś o reset, nic nie rób i nikomu nie podawaj kodu."
    },
    answers: [
      "Przekażę kod temu, kto do mnie o niego napisze",
      "Nikomu nie dam kodu i na wszelki wypadek zmienię hasło",
      "Odpiszę na SMS-a, że o nic nie prosiłem"
    ],
    correct: 1,
    time: 25,
    explanation: "Ktoś najpewniej próbuje dostać się na twoje konto. Nikomu nie dawaj kodu, zmień hasło i włącz weryfikację dwuetapową."
  },
  {
    type: "url",
    short: "Sklep z tanim telefonem",
    prompt: "Kolega przysłał ci link do telefonu za 699 zł zamiast 3499 zł. Zapłacić można tylko przelewem z góry, a sklep nie podaje NIP-u. Czy jest w porządku?",
    content: { url: "https://telefony-wyprzedaz24.shop/nova-x" },
    correct: 0,
    time: 25,
    explanation: "Rabat 80 %, płatność tylko przelewem z góry i brak danych firmy to trzy sygnały ostrzegawcze naraz. Typowy fałszywy sklep – pieniądze by zniknęły, a telefon by nie przyszedł."
  },
  {
    type: "email",
    short: "Subskrypcja StreamPlus",
    prompt: "Przychodzi do ciebie e-mail od serwisu streamingowego. Czy to oszustwo?",
    content: {
      fromName: "StreamPlus",
      fromAddress: "pomoc@streamplus-billing.net",
      subject: "Płatność nieudana – subskrypcja zostanie anulowana",
      preview: "Nie udało się przetworzyć Twojej ostatniej płatności. Zaktualizuj dane płatnicze w ciągu 24 godzin, inaczej konto zostanie anulowane. Zaktualizuj →"
    },
    correct: 0,
    explanation: "Domena streamplus-billing.net nie należy do serwisu, jest presja „w ciągu 24 godzin” i prośba o dane płatnicze przez link. Płatności zawsze sprawdzaj bezpośrednio w aplikacji."
  },
  {
    type: "password",
    short: "Silniejsze hasło",
    prompt: "Które hasło jest silniejsze?",
    content: { a: "Qwerty123!", b: "J7#kpL2!xQ" },
    answers: ["Hasło A", "Hasło B"],
    correct: 1,
    time: 25,
    explanation: "„Qwerty123!” to rząd z klawiatury + „123” + wykrzyknik – dokładnie to, co atakujący sprawdzają w pierwszej kolejności. 10 losowych znaków jest dużo silniejsze."
  },
  {
    type: "situation",
    short: "Telefon „z banku”",
    prompt: "Co zrobisz?",
    content: {
      icon: "phone",
      text: "Dzwoni do ciebie „technik z PewnyBank”: na twoim koncie jest podejrzana płatność. Żeby mógł ją anulować, masz mu podyktować kod, który zaraz przyjdzie SMS-em."
    },
    answers: [
      "Podyktuję mu kod, żeby anulował płatność",
      "Rozłączę się i sam zadzwonię do banku na oficjalny numer",
      "Podam mu tylko połowę kodu"
    ],
    correct: 1,
    time: 25,
    explanation: "Bank nigdy nie prosi o kody z SMS-ów ani hasła. Ten kod w rzeczywistości potwierdziłby płatność oszusta. Rozłącz się i zadzwoń do banku sam na numer z jego strony albo z karty."
  },
  {
    type: "situation",
    short: "Kod QR na biletomacie",
    prompt: "Co zrobisz?",
    content: {
      icon: "qr",
      text: "Na biletomacie jest naklejka z kodem QR „Płać szybko kartą”. Po zeskanowaniu otwiera się strona bilety-szybka-platnosc.com."
    },
    answers: [
      "Zapłacę przez link z kodu QR",
      "Kupię bilet bezpośrednio w biletomacie albo w oficjalnej aplikacji przewoźnika",
      "Wyślę link znajomym, żeby też z niego skorzystali"
    ],
    correct: 1,
    time: 25,
    explanation: "Naklejony kod QR, który prowadzi do obcej domeny, to typowy „quishing”. Oszuści zbierają w ten sposób dane kart. Płać bezpośrednio w biletomacie albo w oficjalnej aplikacji."
  },
  {
    type: "url",
    short: "Bankowość internetowa",
    prompt: "Otworzyłeś bankowość ze swojej zakładki. Czy adres jest w porządku?",
    content: { url: "https://ib.pewnybank.pl/logowanie" },
    correct: 1,
    explanation: "Domena główna to pewnybank.pl – prawdziwy bank. „ib” (bankowość internetowa) to tylko subdomena."
  }
];
