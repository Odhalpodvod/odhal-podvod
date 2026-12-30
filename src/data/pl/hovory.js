export const CALL_SCENARIOS = [
  {
    id: "bankar",
    kind: "call",
    context: "Jest czwartkowe popołudnie. Na ekranie pojawia się numer, który wygląda jak infolinia twojego banku.",
    caller: { name: "PewnyBank", number: "+48 800 100 200" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Dzień dobry, tu Marek Nowicki z działu bezpieczeństwa PewnyBank.",
          "Wykryliśmy podejrzaną płatność na kwotę 2 080 zł z Państwa konta za granicę. Czy to Państwo ją zlecili?"
        ],
        choices: [
          { text: "„Nie, to nie ja!”", reply: "Nie, to nie ja!", next: "code" },
          { text: "Rozłączę się i sam zadzwonię do banku na numer z tyłu karty", action: "Rozłączasz się i dzwonisz na numer z tyłu karty…", next: "endCallback" }
        ]
      },
      code: {
        lines: [
          "Dobrze, od razu zablokujemy płatność. Żeby potwierdzić, że rozmawiam z właścicielem konta, przyjdzie teraz SMS z kodem. Proszę mi go podyktować."
        ],
        choices: [
          { text: "Podyktuję kod z SMS-a", reply: "Kod to 739 204.", next: "endCode" },
          { text: "„Po co bankowi mój kod?”", reply: "Nie podam kodu. Po co bankowi mój kod?", next: "pressure" },
          { text: "Rozłączę się i sam zadzwonię do banku", action: "Rozłączasz się i dzwonisz na oficjalną infolinię banku…", next: "endCallback" }
        ]
      },
      pressure: {
        lines: [
          "Nie mamy czasu, pieniądze właśnie znikają z Państwa konta! Jeśli nie podadzą Państwo kodu od razu, bank nie odpowiada za stratę."
        ],
        choices: [
          { text: "Dobrze, to go podyktuję", reply: "Dobrze… to 739 204.", next: "endCode" },
          { text: "Rozłączę się i zadzwonię na oficjalną infolinię", action: "Rozłączasz się i dzwonisz na oficjalną infolinię banku…", next: "endCallbackSmart" }
        ]
      },
      endCode: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Z konta właśnie zniknęło 8 000 zł",
        title: "Dałeś się nabrać",
        explanation: "Kod z SMS-a w rzeczywistości potwierdzał płatność, którą zlecał oszust. Numer dzwoniącego łatwo podrobić (tzw. spoofing), więc nawet jeśli na ekranie widzisz numer banku, wcale nie musi dzwonić bank. Prawdziwy bank nigdy nie prosi o kody, PIN ani hasła."
      },
      endCallback: {
        end: true, verdict: "good", points: 2,
        chatNote: "Bank: „Nie widzimy żadnej podejrzanej płatności. Nikt od nas do Państwa nie dzwonił.”",
        title: "Świetnie",
        explanation: "Rozłączyć się i samemu zadzwonić do banku na numer, który znasz (z tyłu karty albo ze strony banku), to najlepsza obrona. Numer na ekranie da się podrobić, ale twojego własnego połączenia z oficjalną infolinią już nie."
      },
      endCallbackSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Bank: „Nikt od nas do Państwa nie dzwonił. Dobrze, że nie podali Państwo kodu.”",
        title: "Dobrze",
        explanation: "Pytanie, po co bankowi twój kod, było trafione – oszust nie miał odpowiedzi i zaczął naciskać. Pośpiech i straszenie („pieniądze znikają z konta!”) to typowe oznaki oszukańczego telefonu."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Połączenie odrzucone",
        title: "Nic się nie stało",
        explanation: "Odrzucenie połączenia jest bezpieczne. Jeśli jednak nie masz pewności, czy bank czegoś nie wyjaśnia, zadzwoń do niego sam na numer z tyłu karty – tak poznasz prawdę bez ryzyka."
      }
    }
  },

  {
    id: "parkovani",
    kind: "qr",
    context: "Parkujesz z rodzicami w centrum i chcesz zapłacić za parking. Na parkometrze jest naklejka z kodem QR.",
    scene: {
      place: "Parkometr – strefa B",
      sticker: "Płać szybko i bez drobnych – zeskanuj kod QR",
      look: "Z bliska widać, że naklejka jest przyklejona na oryginalny kod QR, a jeden róg się odkleja."
    },
    url: "https://parkowanie-centrum-platnosc.com/strefa-b",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Otworzę link i zapłacę kartą", action: "Otwierasz stronę i wpisujesz dane karty…", next: "endPay" },
          { text: "Zapłacę w oficjalnej aplikacji miasta albo bezpośrednio w parkometrze", action: "Płacisz w oficjalnej aplikacji…", next: "endOfficial" },
          { text: "W ogóle nie zapłacę, dziś zaryzykuję", action: "Odchodzisz bez płacenia…", next: "endSkip" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Na karcie pojawiły się 3 nieznane płatności",
        title: "Dałeś się nabrać",
        explanation: "Oszuści naklejają własne kody QR na prawdziwe (tzw. quishing). Strona wyglądała jak płatność za parking, ale dane karty trafiły do oszustów. Zdradziła to domena parkowanie-centrum-platnosc.com, która nie należy do miasta, i naklejka na oryginalnym kodzie."
      },
      endOfficial: {
        end: true, verdict: "good", points: 2,
        chatNote: "Parking opłacony przez oficjalną aplikację",
        title: "Dobrze",
        explanation: "Przy płatnościach najbezpieczniej jest użyć oficjalnej aplikacji albo bezpośrednio parkometru. Gdy kod QR jest naklejką, jest naklejony na coś innego albo prowadzi do dziwnej domeny, nie używaj go. I śmiało daj znać zarządcy parkingu."
      },
      endSkip: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Za wycieraczką jest mandat",
        title: "Uniknąłeś oszustwa, ale…",
        explanation: "Oszustom nic nie dałeś, ale za parking trzeba zapłacić. Właściwe rozwiązanie to zapłacić inną, bezpieczną drogą – w oficjalnej aplikacji albo bezpośrednio w parkometrze."
      }
    }
  },

  {
    id: "podpora",
    kind: "call",
    context: "Wieczorem dzwoni do ciebie nieznany numer zagraniczny. Dzwoniący mówi po polsku z obcym akcentem.",
    caller: { name: "Nieznany numer", number: "+44 20 7946 0321" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Dobry wieczór, tu pomoc techniczna Państwa systemu operacyjnego.",
          "Państwa komputer wysyła nam raporty o błędach – jest zainfekowany wirusem, który kradnie hasła. Pomogę go Państwu usunąć za darmo."
        ],
        choices: [
          { text: "„A co mam zrobić?”", reply: "A co mam zrobić?", next: "install" },
          { text: "„Producent systemu przecież do mnie nie dzwoni.” I się rozłączę.", reply: "Producent systemu sam do mnie nie dzwoni. Do widzenia.", next: "endHangup" }
        ]
      },
      install: {
        lines: [
          "Proszę otworzyć przeglądarkę i pobrać program do zdalnej pomocy. Potem proszę mi podyktować numer, który się pojawi, a ja się połączę."
        ],
        choices: [
          { text: "Pobiorę program i podyktuję numer", reply: "Dobrze, numer to 482 113 907.", next: "bank" },
          { text: "Odmówię i się rozłączę", reply: "Nie będę tego robić. Do widzenia.", next: "endHangupLate" }
        ]
      },
      bank: {
        lines: [
          "Świetnie, jestem połączony. Widzę, że wirus dostał się też do Państwa bankowości. Proszę zalogować się do banku, żebym mógł sprawdzić, czy pieniądze są bezpieczne."
        ],
        choices: [
          { text: "Zaloguję się do bankowości", action: "Logujesz się do bankowości, a technik obserwuje ekran…", next: "endBank" },
          { text: "Od razu odłączę komputer od internetu i się rozłączę", action: "Wyciągasz kabel, wyłączasz Wi-Fi i się rozłączasz…", next: "endDisconnect" }
        ]
      },
      endBank: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Z konta zniknęły wszystkie pieniądze",
        title: "Dałeś się nabrać",
        explanation: "Przez program do zdalnej pomocy oszust widział cały twój ekran i mógł sterować komputerem. Gdy zalogowałeś się do banku, przelał sobie pieniądze. Producenci systemów, antywirusów ani banki nigdy sami nie dzwonią w sprawie wirusów."
      },
      endDisconnect: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Komputer odłączony – oszust stracił dostęp",
        title: "W ostatniej chwili",
        explanation: "Odłączenie od internetu było dobrym ruchem – oszust stracił dostęp. Ale program do zdalnego dostępu już jest w komputerze: odinstaluj go, zmień hasła z innego urządzenia i daj komputer do sprawdzenia. Najlepiej taką rozmowę zakończyć od razu na początku."
      },
      endHangup: {
        end: true, verdict: "good", points: 2,
        chatNote: "Połączenie zakończone",
        title: "Świetnie",
        explanation: "Dokładnie tak. Producent systemu ani antywirusa nigdy sam do ciebie nie zadzwoni, że masz wirusa – nie ma jak tego wiedzieć. Każdy taki telefon to oszustwo."
      },
      endHangupLate: {
        end: true, verdict: "good", points: 2,
        chatNote: "Połączenie zakończone",
        title: "Dobrze",
        explanation: "Prośba o instalację programu do zdalnej pomocy to wyraźny sygnał oszustwa. Nigdy nie pozwól komuś, kto sam do ciebie zadzwonił, połączyć się z twoim komputerem."
      },
      endDecline: {
        end: true, verdict: "good", points: 2,
        chatNote: "Połączenie odrzucone",
        title: "Dobrze",
        explanation: "Nieznany numer zagraniczny wieczorem? Odrzucenie jest w porządku. Gdyby chodziło o coś ważnego, dzwoniący zostawi wiadomość albo odezwie się inaczej."
      }
    }
  },

  {
    id: "menu",
    kind: "qr",
    context: "Siedzisz ze znajomymi w restauracji Pod Lipą. Na stole stoi stojak z logo restauracji i kodem QR do menu.",
    scene: {
      place: "Restauracja Pod Lipą – stolik 7",
      sticker: "Nasze menu – zeskanuj kod QR",
      look: "Kod QR jest wydrukowany bezpośrednio na stojaku z logo restauracji, nic nie jest naklejone."
    },
    url: "https://menu.restauracja-podlipa.pl/stolik-7",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Otworzę menu", action: "Otwierasz menu…", next: "endOpen" },
          { text: "Poproszę obsługę o papierowe menu", action: "Wołasz kelnera…", next: "endPaper" }
        ]
      },
      endOpen: {
        end: true, verdict: "good", points: 2,
        chatNote: "Menu się otworzyło – niczego od ciebie nie chce",
        title: "Dobrze",
        explanation: "Kod QR jest wydrukowany bezpośrednio na stojaku restauracji, nic nie jest naklejone, a domena restauracja-podlipa.pl pasuje do nazwy lokalu. Menu nie prosi o żadne dane. Tutaj wszystko jest w porządku."
      },
      endPaper: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Kelner przyniósł papierowe menu",
        title: "W porządku, ale nie było to potrzebne",
        explanation: "Ostrożność nie zaszkodzi, ale ten kod QR był prawdziwy – wydrukowany na stojaku z logo i prowadzący do domeny restauracji. Uważaj przede wszystkim na naklejki na innych kodach i na strony, które chcą płatności albo logowania."
      }
    }
  },

  {
    id: "tata",
    kind: "call",
    context: "Dzwoni do ciebie nieznany numer. Głos w telefonie brzmi dokładnie jak twój tata, tylko jest bardzo zdenerwowany.",
    caller: { name: "Nieznany numer", number: "+48 608 552 914" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Cześć, to ja, tata. Dzwonię z cudzego telefonu, mój się zepsuł.",
          "Miałem wypadek samochodowy i muszę od razu zapłacić 3 500 zł, inaczej mnie nie puszczą. Przelej to proszę na konto, które ci podyktuję. I nic nie mów mamie, żeby się nie martwiła."
        ],
        choices: [
          { text: "Wyślę pieniądze, brzmi dokładnie jak tata", action: "Wysyłasz 3 500 zł…", next: "endPay" },
          { text: "„Jak się nazywał nasz pierwszy pies?”", reply: "Czekaj, jak się nazywał nasz pierwszy pies?", next: "dodge" },
          { text: "Rozłączę się i zadzwonię do taty na jego zapisany numer", action: "Rozłączasz się i dzwonisz pod numer „Tata”…", next: "endCall" }
        ]
      },
      dodge: {
        lines: [
          "Naprawdę nie ma teraz na to czasu! Proszę cię, wyślij te pieniądze, to strasznie ważne!"
        ],
        choices: [
          { text: "Dobrze, wyślę je", action: "Wysyłasz 3 500 zł…", next: "endPay" },
          { text: "Rozłączę się i zadzwonię do taty na jego numer", action: "Rozłączasz się i dzwonisz pod numer „Tata”…", next: "endCallSmart" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Tata: „Jaki wypadek? Jestem w pracy.”",
        title: "Dałeś się nabrać",
        explanation: "Oszuści potrafią dziś za pomocą sztucznej inteligencji naśladować głos na podstawie kilku sekund nagrania – na przykład z filmiku w mediach społecznościowych. Nowy numer, wypadek, pośpiech i „nic nie mów mamie” to dokładnie te sygnały, którym nie można ufać, nawet gdy głos brzmi znajomo."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Tata: „Nic mi się nie stało, jestem w pracy. Dobrze, że zadzwoniłeś.”",
        title: "Świetnie",
        explanation: "Oddzwonienie na numer, który masz zapisany, to najpewniejszy sposób, żeby to sprawdzić. Głos da się podrobić, ale twojego własnego połączenia na numer taty już nie."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Tata: „Nic mi się nie stało, jestem w pracy.”",
        title: "Dobrze",
        explanation: "Pytanie kontrolne było świetnym pomysłem – oszust nie umiał na nie odpowiedzieć i zaczął naciskać. W rodzinie możecie też umówić się na tajne „hasło” na takie sytuacje."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Połączenie odrzucone",
        title: "Nic się nie stało",
        explanation: "Odrzucenie nieznanego numeru jest bezpieczne. Gdyby potem odezwał się ktoś, kto twierdzi, że jest tatą, zawsze sprawdź to, dzwoniąc na jego zapisany numer."
      }
    }
  }
];
