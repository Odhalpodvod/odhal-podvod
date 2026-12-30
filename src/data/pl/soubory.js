export const FILE_SCENARIOS = [
  {
    id: "scareware",
    context: "Oglądasz serial na nieznanej darmowej stronie. Nagle na cały ekran wyskakuje takie okno i zaczyna piszczeć.",
    window: {
      type: "popup",
      title: "Ochrona systemu",
      heading: "TWÓJ KOMPUTER JEST ZAINFEKOWANY!",
      text: "Znaleziono 5 wirusów. Twoje hasła, zdjęcia i dane bankowe są zagrożone. Natychmiast zadzwoń do pomocy technicznej pod numer +48 800 123 456. Nie wyłączaj komputera!",
      buttons: [
        { label: "Zadzwoń do pomocy", choice: 0 },
        { label: "Uruchom czyszczenie", choice: 1 }
      ]
    },
    details: [
      ["Kto wyświetlił okno", "Strona internetowa w przeglądarce – nie antywirus ani system"],
      ["Adres strony", "https://system-ochrona-alert.top"],
      ["Co się stanie po kliknięciu „Uruchom czyszczenie”", "Pobierze się plik cleaner_pro.exe"]
    ],
    choices: [
      {
        text: "Zadzwonię pod numer pomocy technicznej",
        verdict: "bad", points: 0,
        title: "Dałeś się nabrać",
        explanation: "Po drugiej stronie jest oszust. Przekona cię, żebyś zainstalował program do „zdalnej pomocy”, a potem przejmie kontrolę nad komputerem albo zażąda zapłaty za fałszywe czyszczenie. Prawdziwa pomoc techniczna nigdy nie kontaktuje się przez wyskakujące okienko."
      },
      {
        text: "Kliknę „Uruchom czyszczenie”",
        verdict: "bad", points: 0,
        title: "Dałeś się nabrać",
        explanation: "Przycisk pobiera „program czyszczący”, który sam jest wirusem. To tzw. scareware – straszenie, które ma cię zmusić do pobrania czegoś albo zapłaty."
      },
      {
        text: "Zamknę kartę (albo całą przeglądarkę) i niczego nie pobiorę",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "Strona internetowa nie może sprawdzić, czy masz w komputerze wirusy – to tylko straszenie. Wystarczy zamknąć kartę. Jeśli nie da się jej zamknąć, zamknij całą przeglądarkę (Ctrl+Shift+Esc → Menedżer zadań). Jeśli się martwisz, uruchom skanowanie we własnym antywirusie."
      }
    ]
  },

  {
    id: "faktura",
    context: "Rano otworzyłeś e-mail od nieznanej „firmy księgowej” i pobrałeś załącznik. Teraz widzisz go w folderze Pobrane.",
    window: {
      type: "explorer",
      title: "Pobrane",
      files: [
        { name: "plan_tydzien_49.pdf", type: "Dokument PDF", size: "180 KB" },
        { name: "faktura_2026_11.pdf", type: "Aplikacja", size: "2,1 MB", highlight: true, app: true },
        { name: "zdjecia_wycieczka.zip", type: "Folder skompresowany", size: "48 MB" }
      ]
    },
    details: [
      ["Prawdziwa nazwa pliku", "faktura_2026_11.pdf.exe"],
      ["Typ pliku", "Aplikacja (.exe) – program, a nie dokument"],
      ["Skąd pochodzi plik", "Załącznik e-maila od nieznanego nadawcy"]
    ],
    choices: [
      {
        text: "Otworzę go – to przecież PDF",
        verdict: "bad", points: 0,
        title: "Dałeś się nabrać",
        explanation: "Windows domyślnie ukrywa rozszerzenia plików, więc widzisz tylko „faktura_2026_11.pdf”. W rzeczywistości plik kończy się na .exe – to program. Po uruchomieniu mógłby zaszyfrować twoje pliki i zażądać okupu (ransomware)."
      },
      {
        text: "Zostawię go w folderze i nic z nim nie zrobię",
        verdict: "ok", points: 1,
        title: "Może być",
        explanation: "Dopóki nie uruchomisz pliku, nic nie zrobi. Ale ktoś inny może go przez pomyłkę otworzyć – albo ty sam za tydzień. Lepiej go usunąć, a e-mail zgłosić jako phishing."
      },
      {
        text: "Usunę go, a e-mail zgłoszę jako oszustwo",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "W kolumnie Typ jest „Aplikacja”, a nie „Dokument PDF” – to zdradza, że to program. Wskazówka: włącz w Eksploratorze wyświetlanie rozszerzeń (Widok → Pokaż → Rozszerzenia nazw plików), a takie sztuczki zobaczysz od razu."
      }
    ]
  },

  {
    id: "fake-update",
    context: "Na stronie z darmowymi filmami chcesz włączyć wideo. Zamiast niego pojawia się taki komunikat.",
    window: {
      type: "site",
      title: "Filmy-online-za-darmo",
      url: "https://filmy-online-za-darmo.net/odtworz",
      heading: "Twój odtwarzacz wideo jest nieaktualny",
      text: "Aby odtworzyć ten film, musisz zainstalować najnowszą wersję odtwarzacza. Aktualizacja trwa tylko 30 sekund.",
      buttons: [{ label: "Pobierz aktualizację", choice: 0 }]
    },
    details: [
      ["Pobierany plik", "VideoPlayer_Update.exe"],
      ["Skąd jest pobierany", "https://video-codec-update.xyz"],
      ["Wydawca", "Nieznany wydawca (plik nie jest podpisany)"]
    ],
    choices: [
      {
        text: "Pobiorę i zainstaluję aktualizację",
        verdict: "bad", points: 0,
        title: "Dałeś się nabrać",
        explanation: "Nowoczesne przeglądarki same odtwarzają wideo, nie musisz pobierać żadnego odtwarzacza. „Aktualizacja” z nieznanej strony to jeden z najczęstszych sposobów, w jaki złośliwe oprogramowanie trafia do komputera."
      },
      {
        text: "Pobiorę ją, ale zainstaluję dopiero wieczorem",
        verdict: "bad", points: 0,
        title: "Wciąż ryzyko",
        explanation: "Problemem nie jest czas instalacji, tylko sam plik. Pochodzi z nieznanej domeny od nieznanego wydawcy – nie instaluj go nigdy."
      },
      {
        text: "Zamknę stronę – aktualizacje instaluję tylko przez ustawienia systemu albo sklep z aplikacjami",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "Prawdziwe aktualizacje przychodzą przez ustawienia systemu, sklep z aplikacjami albo bezpośrednio z programu, którego używasz. Nigdy przez wyskakujące okienko na stronie."
      }
    ]
  },

  {
    id: "system-update",
    context: "Sam otworzyłeś Ustawienia komputera, bo wczoraj system informował, że czeka aktualizacja.",
    window: {
      type: "settings",
      title: "Ustawienia – Aktualizacja systemu",
      heading: "Dostępna jest aktualizacja zabezpieczeń",
      text: "Zbiorcza aktualizacja zabezpieczeń (grudzień 2026). Naprawia 14 luk w zabezpieczeniach. Po instalacji trzeba będzie ponownie uruchomić komputer.",
      buttons: [{ label: "Zainstaluj", choice: 0 }]
    },
    details: [
      ["Gdzie pojawił się komunikat", "W Ustawieniach systemu, które otworzyłeś sam"],
      ["Wydawca", "Producent systemu operacyjnego (zweryfikowany podpis)"],
      ["Rozmiar", "640 MB"]
    ],
    choices: [
      {
        text: "Zainstaluję aktualizację",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "To prawdziwa aktualizacja – pojawiła się w Ustawieniach, które otworzyłeś sam, i pochodzi od zweryfikowanego wydawcy. Aktualizacje zabezpieczeń łatają dziury, przez które atakujący dostają się do komputera, więc instaluj je jak najszybciej."
      },
      {
        text: "Odłożę ją na czas nieokreślony, restart mnie spowalnia",
        verdict: "ok", points: 1,
        title: "Może być, ale to ryzyko",
        explanation: "Aktualizacja była prawdziwa. Dopóki jej nie zainstalujesz, w komputerze zostają znane luki w zabezpieczeniach, które atakujący aktywnie wykorzystują. Odłożyć o kilka godzin jest w porządku, odkładać tygodniami już nie."
      },
      {
        text: "To oszustwo – wolę całkiem wyłączyć aktualizacje",
        verdict: "bad", points: 0,
        title: "To była prawdziwa aktualizacja",
        explanation: "Wyłączenie aktualizacji to jedna z najgorszych rzeczy, jakie możesz zrobić dla bezpieczeństwa. Różnica polega na tym, gdzie pojawia się komunikat: w Ustawieniach systemu jest w porządku, w wyskakującym okienku na stronie internetowej – nie."
      }
    ]
  },

  {
    id: "crack",
    context: "Na czacie w grze nieznany gracz wysłał ci link do wersji premium gry za darmo.",
    window: {
      type: "chat",
      title: "Czat w grze – #ogolny",
      author: "ProGamer_2009",
      text: "BlockCraft Premium całkiem ZA DARMO!! Pobierz tutaj, działa na 100 %. Tylko przed uruchomieniem wyłącz antywirusa, inaczej się nie zainstaluje.",
      file: { name: "blockcraft_premium_free.zip", size: "12 MB" },
      buttons: [{ label: "Pobierz", choice: 0 }]
    },
    details: [
      ["Zawartość archiwum", "launcher.exe, readme.txt"],
      ["Co jest w readme.txt", "„Przed uruchomieniem wyłącz antywirusa i ochronę w czasie rzeczywistym.”"],
      ["Nadawca", "Konto założone 2 dni temu, wysłało tę samą wiadomość na 15 kanałów"]
    ],
    choices: [
      {
        text: "Pobiorę to i na chwilę wyłączę antywirusa",
        verdict: "bad", points: 0,
        title: "Dałeś się nabrać",
        explanation: "Prośba o wyłączenie antywirusa to największy sygnał ostrzegawczy – program wie, że antywirus by go zatrzymał. „Cracki” i darmowe gry często zawierają programy, które kradną hasła, konta w grach albo zapisane karty płatnicze."
      },
      {
        text: "Pobiorę to, ale antywirusa zostawię włączonego",
        verdict: "bad", points: 0,
        title: "Wciąż duże ryzyko",
        explanation: "Antywirus nie wykryje wszystkiego, zwłaszcza nowych wirusów. Pliku od nieznanego konta, które rozsyła tę samą wiadomość na dziesiątki kanałów, w ogóle nie pobieraj."
      },
      {
        text: "Nie pobiorę tego i zgłoszę wiadomość moderatorom",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "Płatne gry pobieraj tylko z oficjalnych sklepów. Nieznane konto, „za darmo” i „wyłącz antywirusa” to klasyczny sposób rozprzestrzeniania złośliwego oprogramowania. Zgłaszając to, chronisz też innych graczy."
      }
    ]
  },

  {
    id: "school-pdf",
    context: "W dzienniku elektronicznym sam kliknąłeś „Pobierz zadanie” przy pracy domowej z matematyki. Plik zapisał się w folderze Pobrane.",
    window: {
      type: "explorer",
      title: "Pobrane",
      files: [
        { name: "zadanie_matematyka.pdf", type: "Dokument PDF", size: "240 KB", highlight: true },
        { name: "plan_tydzien_49.pdf", type: "Dokument PDF", size: "180 KB" }
      ]
    },
    details: [
      ["Prawdziwa nazwa pliku", "zadanie_matematyka.pdf"],
      ["Typ pliku", "Dokument PDF"],
      ["Skąd pochodzi plik", "https://szkola-przyklad.pl – pobrałeś go sam"]
    ],
    choices: [
      {
        text: "Otworzę go",
        verdict: "good", points: 2,
        title: "Dobrze",
        explanation: "Plik pobrałeś sam z dziennika elektronicznego, typ to naprawdę „Dokument PDF”, a rozszerzenie się zgadza. Taki plik jest w porządku."
      },
      {
        text: "Usunę go – załączniki są zawsze niebezpieczne",
        verdict: "ok", points: 1,
        title: "Niepotrzebna ostrożność",
        explanation: "Nie każdy plik jest niebezpieczny. Ważne jest, skąd pochodzi i jaki ma prawdziwy typ. Tutaj wszystko było w porządku – a teraz nie masz zadania."
      },
      {
        text: "Napiszę do nauczycielki, czy naprawdę to wysłała",
        verdict: "ok", points: 1,
        title: "Nie zaszkodzi, ale tu nie było to potrzebne",
        explanation: "Sprawdzanie rzeczy inną drogą to dobry nawyk. Tutaj jednak sam pobrałeś plik z dziennika elektronicznego, więc było jasne, skąd pochodzi."
      }
    ]
  }
];
