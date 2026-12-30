export const SMS_SCENARIOS = [
  {
    id: "balik",
    contact: "+44 7700 900 123",
    contactInfo: "Nieznany numer zagraniczny",
    avatar: "help",
    context: "Czekasz na paczkę ze słuchawkami z SzybkiegoSklepu. Przychodzi do ciebie taki SMS.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "SzybkaPoczta: Twojej przesyłki nie można doręczyć z powodu nieopłaconej opłaty pocztowej (1,99 zł). Zapłać w ciągu 24 godzin, inaczej wróci do nadawcy:",
            link: "szybkapoczta-pl.top/platnosc"
          }
        ],
        choices: [
          { text: "Kliknę link i zapłacę – to tylko 1,99 zł", action: "Otwierasz link i wpisujesz dane karty…", next: "endPay" },
          { text: "Otworzę oficjalną aplikację SzybkiejPoczty i sprawdzę przesyłkę tam", action: "Sprawdzasz przesyłkę w aplikacji przewoźnika…", next: "endCheck" },
          { text: "Usunę SMS-a i zgłoszę go jako spam", action: "Wiadomość usunięta i zgłoszona", next: "endDelete" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Oszust ma dane twojej karty",
        title: "Dałeś się nabrać!",
        text: "Na fałszywej stronie podałbyś numer karty. Oszustom nie chodzi o 1,99 zł – z danymi karty zapłacą potem dużo więcej. Zwróć uwagę: SMS przyszedł z zagranicznego numeru (+44), a link prowadzi do szybkapoczta-pl.top, a nie do szybkapoczta.pl."
      },
      endCheck: {
        end: true, verdict: "good", points: 2,
        chatNote: "W aplikacji nie ma żadnej dopłaty – to było oszustwo",
        title: "Świetnie!",
        text: "Sprawdzenie informacji inną, bezpieczną drogą to najlepsza reakcja. W oficjalnej aplikacji zobaczysz, że żadna dopłata nie istnieje. Zagraniczny numer, pośpiech i dziwna domena zdradziły oszustwo."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Oszustwo zdemaskowane",
        title: "Dobrze!",
        text: "Zagraniczny numer, mała kwota, presja czasu i link do obcej domeny = typowe oszustwo. Zgłaszając spam, pomagasz operatorowi blokować takie wiadomości także innym."
      }
    }
  },

  {
    id: "doruceni",
    contact: "SzybkaPoczta",
    contactInfo: "Nadawca SMS",
    avatar: "package",
    context: "Wczoraj dostałeś e-mail z SzybkiegoSklepu, że słuchawki są w drodze. Dziś rano przychodzi taki SMS.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "SzybkaPoczta: Przesyłka nr SP48213 od SzybkiSklep zostanie doręczona dziś w godz. 10:00–14:00. Śledzenie przesyłki:",
            link: "www.szybkapoczta.pl/sledzenie/SP48213"
          }
        ],
        choices: [
          { text: "Wszystko w porządku – poczekam na kuriera", action: "Czekasz na kuriera…", next: "endWait" },
          { text: "Kliknę link i sprawdzę, gdzie jest przesyłka", action: "Otwierasz śledzenie przesyłki…", next: "endTrack" },
          { text: "To oszustwo, usunę to", action: "Wiadomość usunięta", next: "endDelete" }
        ]
      },
      endWait: {
        end: true, verdict: "good", points: 2,
        chatNote: "Kurier przyjechał, słuchawki są w domu!",
        title: "Dobrze, wiadomość była prawdziwa!",
        text: "Wiadomość pasuje do twojego prawdziwego zamówienia, niczego od ciebie nie chce (żadnej płatności ani danych), a link prowadzi do prawdziwej domeny szybkapoczta.pl. Uwaga: nazwę nadawcy SMS-a da się podrobić – dlatego zawsze liczy się treść i domena."
      },
      endTrack: {
        end: true, verdict: "good", points: 2,
        chatNote: "Przesyłka jest w drodze do ciebie",
        title: "W porządku!",
        text: "Link prowadzi do prawdziwej domeny szybkapoczta.pl, a strona niczego od ciebie nie chce. Jeszcze bezpieczniejszy nawyk to jednak otwieranie śledzenia bezpośrednio w aplikacji przewoźnika – wtedy nie musisz się zastanawiać, czy link jest prawdziwy."
      },
      endDelete: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Ta wiadomość była prawdziwa",
        title: "Niepotrzebna ostrożność",
        text: "Ten SMS był prawdziwy: numer przesyłki pasuje do twojego zamówienia, nic nie trzeba płacić, a domena to szybkapoczta.pl. Usunięcie niczego nie zepsuło, ale dobrze jest umieć rozpoznać też wiadomość, której można zaufać."
      }
    }
  },

  {
    id: "mama",
    contact: "+48 512 345 678",
    contactInfo: "Numer niezapisany",
    avatar: "help",
    context: "Mamę masz w telefonie zapisaną jako „Mama”. Teraz jednak pisze do ciebie nieznany numer.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "them", text: "Cześć, to ja, mama 🙂 Zepsuł mi się telefon, to mój nowy numer. Zapisz go sobie." }
        ],
        choices: [
          { text: "Odpiszę: „Cześć mamo, jasne! Co się stało?”", reply: "Cześć mamo, jasne, zapiszę 🙂 Co się stało?", next: "money" },
          { text: "Zadzwonię do mamy na stary numer", action: "Dzwonisz pod numer „Mama”…", next: "endCallEarly" },
          { text: "Nie odpowiem", action: "Ignorujesz wiadomość", next: "endIgnore" }
        ]
      },
      money: {
        messages: [
          { from: "them", text: "Wpadł mi do wody 😩 Słuchaj, potrzebuję szybko pomocy. Muszę dziś zapłacić fakturę, a bankowość na nowym telefonie jeszcze mi nie działa." },
          { from: "them", text: "Możesz mi przelać 800 zł na to konto? 12 3456 0000 1111 2222 3333 4444. Wieczorem ci oddam, obiecuję ❤️" }
        ],
        choices: [
          { text: "Wyślę pieniądze, to przecież mama", action: "Wysyłasz 800 zł…", next: "endPaid" },
          { text: "Zapytam o coś, co wie tylko mama", reply: "Jak ma na imię nasz pies? 🐶", next: "dodge" },
          { text: "Zadzwonię do mamy na stary numer", action: "Dzwonisz pod numer „Mama”…", next: "endCall" }
        ]
      },
      dodge: {
        messages: [
          { from: "them", text: "Naprawdę nie mam teraz czasu na głupoty 😤 Proszę cię, wyślij to od razu, bo inaczej będę mieć duży problem!" }
        ],
        choices: [
          { text: "Dobrze, to wyślę", action: "Wysyłasz 800 zł…", next: "endPaid" },
          { text: "To dziwne. Zadzwonię do mamy na stary numer", action: "Dzwonisz pod numer „Mama”…", next: "endCallSmart" }
        ]
      },
      endPaid: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Pieniądze przepadły",
        title: "Dałeś się nabrać!",
        text: "To oszustwo „na dziecko” w wersji „cześć, mamo”: nowy numer, wymówka, dlaczego nie może zapłacić sama, pośpiech i prośba o pieniądze. Mama o niczym nie wiedziała. Pieniądze wysłane oszustowi zwykle już nie wracają."
      },
      endCallEarly: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mama: „Jaki nowy numer? Mam ciągle stary!”",
        title: "Świetnie!",
        text: "Mama odebrała na starym numerze i o żadnym nowym nie wie. Sprawdzenie przez znany kontakt to najlepsza obrona – i od razu możesz ostrzec mamę, że ktoś pisze w jej imieniu."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mama: „Ja do ciebie nie pisałam!”",
        title: "Dobrze!",
        text: "Mama o niczym nie wie – to był oszust. Zawsze, gdy ktoś z „nowego numeru” chce pieniędzy, zadzwoń na stary numer albo zapytaj osobiście."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mama: „Ja do ciebie nie pisałam!”",
        title: "Świetnie!",
        text: "Pytanie kontrolne było świetnym pomysłem. Oszust nie umiał na nie odpowiedzieć i zaczął naciskać – to wyraźny sygnał. Mama potwierdziła przez telefon, że nic nie pisała."
      },
      endIgnore: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Rozmowa się skończyła",
        title: "Nic się nie stało",
        text: "Nie dałeś się nabrać, ale jeszcze lepiej jest zadzwonić do mamy na stary numer. Sprawdzisz to i od razu ją ostrzeżesz, że ktoś podszywa się pod nią – oszust może pisać też do innych osób z rodziny."
      }
    }
  },

  {
    id: "vyhra",
    contact: "INFO-WYGRANA",
    contactInfo: "Nadawca SMS",
    avatar: "gift",
    context: "Ostatnio nie zgłaszałeś się do żadnego konkursu.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "🎉 GRATULUJEMY! Twój numer został wylosowany w świątecznym konkursie i wygrywa telefon o wartości 5000 zł! Odbierz nagrodę w ciągu 2 godzin:",
            link: "wygrana-prezent.win/odbierz"
          },
          { from: "them", text: "Wystarczy tylko opłacić przesyłkę 9,99 zł 📦" }
        ],
        choices: [
          { text: "Kliknę i odbiorę nagrodę", action: "Otwierasz link i wpisujesz dane karty…", next: "endClick" },
          { text: "Odpiszę „STOP”, żeby już nie pisali", reply: "STOP", next: "endStop" },
          { text: "Usunę i zgłoszę jako spam", action: "Wiadomość usunięta i zgłoszona", next: "endDelete" }
        ]
      },
      endClick: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Zamiast telefonu z konta zaczęły znikać pieniądze",
        title: "Dałeś się nabrać!",
        text: "Nie zgłaszałeś się do żadnego konkursu, więc nie możesz niczego wygrać. Strona chciała danych karty na „przesyłkę” – a potem mogą ściągać z ciebie pieniądze, na przykład za ukrytą subskrypcję."
      },
      endStop: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Po godzinie przyszły kolejne 3 „wygrane”…",
        title: "Może być",
        text: "Lepiej niż kliknąć, ale odpowiadając, potwierdzasz oszustom, że twój numer jest aktywny i ktoś go czyta. Potem mogą przychodzić kolejne oszukańcze wiadomości. Na oszukańcze SMS-y lepiej w ogóle nie odpowiadaj."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Oszustwo zdemaskowane",
        title: "Dobrze!",
        text: "Wygrana w konkursie, do którego się nie zgłaszałeś + limit czasu + opłata za „przesyłkę” przez link = oczywiste oszustwo. Usunąć i zgłosić to najlepsza reakcja."
      }
    }
  },

  {
    id: "kod",
    contact: "Tomek",
    contactInfo: "Kolega z klasy",
    avatar: "user",
    context: "Nigdzie się teraz nie logujesz. Nagle przychodzi SMS z kodem, a zaraz potem wiadomość od kolegi Tomka.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "notification", text: "SMS od Kumple: Twój kod weryfikacyjny to 482913. Nikomu go nie podawaj. Nie prosiłeś o niego? Zignoruj tę wiadomość." },
          { from: "them", text: "Siema 👋 sorki, przez pomyłkę przy logowaniu wpisałem twój numer zamiast swojego 🙈 Przyszedł ci kod? Możesz mi go wysłać?" }
        ],
        choices: [
          { text: "Wyślę mu ten kod, to kolega", reply: "Jasne, to 482913 👍", next: "endSent" },
          { text: "Zapytam, do czego go potrzebuje", reply: "A do czego ci on? 🤔", next: "push" },
          { text: "Nie wyślę kodu, zadzwonię do Tomka i zmienię hasło", action: "Dzwonisz do Tomka…", next: "endGood" }
        ]
      },
      push: {
        messages: [
          { from: "them", text: "No żebym mógł się zalogować 😅 Wyślij szybko, proszę, za minutę wygaśnie!" }
        ],
        choices: [
          { text: "Dobra, wyślę go", reply: "Ok, 482913", next: "endSent" },
          { text: "Nie wyślę. Zadzwonię do niego i zmienię hasło", action: "Dzwonisz do Tomka…", next: "endGood" }
        ]
      },
      endSent: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Wylogowano cię z konta w Kumple",
        title: "Konto przepadło!",
        text: "Kod nie był dla Tomka, tylko do logowania na TWOJE konto. Kontem Tomka najpewniej rządzi już oszust i za jego pomocą kradnie kolejne konta. Teraz zmieni ci hasło i zacznie pisać do twoich znajomych – i wszystko się powtarza."
      },
      endGood: {
        end: true, verdict: "good", points: 2,
        chatNote: "Tomek: „Co? Ja do ciebie nie pisałem… chyba ktoś ukradł mi konto!”",
        title: "Świetnie!",
        text: "Kodu weryfikacyjnego nigdy nikomu nie wysyłaj – ani koledze, ani „pomocy technicznej”. Przyszedł do ciebie, bo ktoś próbował zalogować się na twoje konto. Pomogłeś Tomkowi odkryć, że ukradziono mu konto, a sobie na wszelki wypadek zmieniłeś hasło."
      }
    }
  }
];
