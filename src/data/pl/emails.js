export const EMAIL_SCENARIO = "Jesteś uczniem. W zeszłym tygodniu zamówiłeś w sklepie internetowym **SzybkiSklep** słuchawki bezprzewodowe. Konto masz w **PewnyBank**, a twoja szkoła ma adres **@szkola-przyklad.pl**.";

export const EMAILS = [
  {
    id: "banka",
    phishing: true,
    time: "8:14",
    from: {
      name: "PewnyBank – Bezpieczeństwo",
      address: "bezpieczenstwo@pewnybank-weryfikacja.ru",
      clue: "Ten adres nie należy do banku. Prawdziwy bank pisze ze swojej domeny (@pewnybank.pl), a nie z „pewnybank-weryfikacja.ru”."
    },
    subject: {
      text: "⚠️ Twoje konto zostanie ZABLOKOWANE!",
      clue: "Groźba i wielkie litery w temacie. Oszust chce wywołać panikę, żebyś działał szybko i nie myślał."
    },
    body: [
      { text: "Szanowny Kliencie,", clue: "Bezosobowy zwrot. Twój bank zna twoje imię." },
      { text: "wykryliśmy podejrzaną aktywność na Twoim koncie. Ze względów bezpieczeństwa konieczne jest potwierdzenie Twojej tożsamości." },
      { text: "Jeśli nie potwierdzisz swoich danych w ciągu 24 godzin, konto zostanie trwale zablokowane, a środki zamrożone.", clue: "Presja czasu i groźba. Bank nigdy nie prosi o potwierdzenie danych pod groźbą zablokowania konta." },
      { type: "link", text: "https://www.pewnybank.pl/weryfikacja", url: "http://pewnybank-weryfikacja.ru/login.php", clue: "Tekst linku wygląda jak strona banku, ale w rzeczywistości prowadzi do zupełnie innej domeny: pewnybank-weryfikacja.ru." },
      { text: "Dziękujemy za współpracę,\nZespół PewnyBank" }
    ],
    summary: "Klasyczny phishing: fałszywy nadawca, panika, presja czasu i link, który prowadzi gdzie indziej, niż twierdzi. Bank nigdy nie poprosi cię o podanie danych przez link w e-mailu – zawsze loguj się sam przez aplikację albo stronę banku."
  },

  {
    id: "balik",
    phishing: true,
    time: "Wczoraj",
    from: {
      name: "SzybkaPoczta",
      address: "info@szybkapoczta.delivery-pl.com",
      clue: "Prawdziwa domena to „delivery-pl.com”, a nie szybkapoczta.pl. Słowo „szybkapoczta” jest na początku tylko po to, żeby adres wyglądał wiarygodnie."
    },
    subject: { text: "Twoja przesyłka czeka na doręczenie" },
    body: [
      { text: "Dzień dobry," },
      { text: "nie udało się doręczyć Twojej przesyłki z powodu nieopłaconej opłaty pocztowej." },
      { text: "Aby otrzymać przesyłkę, uiść dopłatę w wysokości 1,99 zł.", clue: "Mała kwota ma wyglądać niewinnie. Oszustom nie chodzi o 1,99 zł, tylko o numer twojej karty płatniczej." },
      { type: "link", text: "Zapłać 1,99 zł", url: "https://szybkapoczta-platnosc.xyz/karta", clue: "Link prowadzi do dziwnej domeny .xyz, a nie na stronę przewoźnika." },
      { text: "Jeśli opłata nie zostanie uiszczona w ciągu 48 godzin, przesyłka wróci do nadawcy.", clue: "Znowu presja czasu – masz nie mieć czasu, żeby to sprawdzić." },
      { text: "Twój zespół SzybkaPoczta" }
    ],
    summary: "Bardzo częste oszustwo, bo wiele osób naprawdę czeka na paczkę. Status przesyłki zawsze sprawdzaj bezpośrednio na stronie albo w aplikacji przewoźnika według numeru przesyłki – nigdy przez link w e-mailu lub SMS-ie."
  },

  {
    id: "objednavka",
    phishing: false,
    time: "Wczoraj",
    from: { name: "SzybkiSklep", address: "zamowienia@szybkisklep.pl" },
    subject: { text: "Potwierdzenie zamówienia nr 458712" },
    body: [
      { text: "Dzień dobry, {jmeno}," },
      { text: "dziękujemy za zamówienie. Słuchawki bezprzewodowe dotrą do Ciebie w ciągu 2–3 dni roboczych." },
      { text: "Status zamówienia możesz w każdej chwili sprawdzić na swoim koncie:" },
      { type: "link", text: "https://www.szybkisklep.pl/moje-zamowienia", url: "https://www.szybkisklep.pl/moje-zamowienia" },
      { text: "Dziękujemy, że robisz u nas zakupy.\nZespół SzybkiSklep" }
    ],
    summary: "Ten e-mail jest w porządku: nadawca pisze z oficjalnej domeny, zwraca się do ciebie po imieniu, wiadomość pasuje do twojego prawdziwego zamówienia, niczego od ciebie nie chce, a link prowadzi tam, gdzie twierdzi. (Mimo to najbezpieczniej jest otworzyć stronę sklepu samodzielnie.)"
  },

  {
    id: "rozvrh",
    phishing: false,
    time: "pon.",
    from: { name: "mgr Anna Nowak", address: "anna.nowak@szkola-przyklad.pl" },
    subject: { text: "Zmiana planu lekcji na przyszły tydzień" },
    body: [
      { text: "Dzień dobry wszystkim," },
      { text: "w załączniku przesyłam zmieniony plan lekcji na przyszły tydzień. We wtorek odpada 3. lekcja matematyki, w zamian będzie w czwartek na 6. lekcji." },
      { text: "Zmiana jest wpisana także w dzienniku elektronicznym." },
      { text: "Miłego dnia,\nAnna Nowak" }
    ],
    attachment: { name: "plan_tydzien_49.pdf" },
    summary: "Bezpieczny e-mail: szkolna domena, rzeczowa treść bez presji, załącznik to zwykły PDF, a informację możesz sprawdzić też w dzienniku elektronicznym."
  },

  {
    id: "reditel",
    phishing: true,
    time: "pon.",
    from: {
      name: "Tomasz Kowalski – dyrektor",
      address: "dyrektor.kowalski.szkola@gmail.com",
      clue: "Dyrektor pisałby ze szkolnego adresu (@szkola-przyklad.pl), a nie z prywatnego Gmaila. Konto Gmail z dowolnym imieniem może założyć każdy."
    },
    subject: { text: "Szybka prośba" },
    body: [
      { text: "Cześć {jmeno}," },
      { text: "jestem teraz na zebraniu i nie mogę rozmawiać przez telefon, ale potrzebuję szybko twojej pomocy.", clue: "Wymówka, dlaczego nie może zadzwonić – żebyś nie mógł tego sprawdzić telefonicznie." },
      { text: "Kup proszę 4 karty podarunkowe Google Play po 100 zł i wyślij mi zdjęcia kodów. Jutro od razu oddam ci pieniądze.", clue: "Karty podarunkowe to ulubiony sposób oszustów na zdobycie pieniędzy, których nie da się wyśledzić. Żaden dyrektor cię o to nie poprosi." },
      { text: "To niespodzianka dla nauczycieli, więc proszę, nikomu nie mów.", clue: "Prośba o dyskrecję – oszust nie chce, żebyś z kimś o tym porozmawiał i to sprawdził." },
      { text: "Dzięki wielkie,\nT. Kowalski" }
    ],
    summary: "Oszustwo typu „fałszywy szef”. Atakujący podaje się za kogoś z autorytetem, naciska na pośpiech i dyskrecję. Taką prośbę zawsze sprawdź inną drogą – osobiście albo dzwoniąc na numer, który znasz."
  },

  {
    id: "faktura",
    phishing: true,
    time: "28.11",
    from: {
      name: "Dział księgowości",
      address: "faktury@uslugi-ksiegowe.biz",
      clue: "Nieznany nadawca, z którym nie masz nic wspólnego – nigdy niczego od nich nie zamawiałeś."
    },
    subject: {
      text: "Faktura nr 2026-1145 – NIEOPŁACONA",
      clue: "Faktura za coś, czego nie zamawiałeś, i groźne „NIEOPŁACONA” wielkimi literami."
    },
    body: [
      { text: "Dzień dobry," },
      { text: "w załączniku przesyłamy fakturę za wykonane usługi, która jest już 14 dni po terminie płatności." },
      { text: "Aby wyświetlić fakturę, otwórz załączony plik.", clue: "Cały e-mail jest zbudowany tak, żebyś otworzył załącznik." },
      { text: "W przypadku braku płatności przekażemy należność do windykacji.", clue: "Groźba, która ma wywołać strach." },
      { text: "Z poważaniem\nDział księgowości" }
    ],
    attachment: {
      name: "faktura_2026-1145.pdf.exe",
      clue: "Podwójne rozszerzenie! Plik udaje PDF, ale kończy się na .exe – to program, który po uruchomieniu mógłby zainfekować komputer."
    },
    summary: "Oszustwo z zainfekowanym załącznikiem. Nigdy nie otwieraj nieoczekiwanych załączników, zwłaszcza plików .exe, .zip albo z podwójnym rozszerzeniem. Jeśli nie masz pewności, zapytaj nadawcę inną drogą."
  }
];
