export const SIGNALS = [
  { id: "price", label: "Nierealnie niska cena" },
  { id: "contact", label: "Brak NIP-u, adresu lub telefonu" },
  { id: "payment", label: "Tylko przelew z góry lub kryptowaluta" },
  { id: "reviews", label: "Podejrzane opinie albo ich brak" },
  { id: "age", label: "Strona istnieje od niedawna" },
  { id: "pressure", label: "Odliczanie i presja na szybki zakup" }
];

export const SECTIONS = [
  { id: "contact", label: "Kontakt i firma", icon: "users" },
  { id: "payment", label: "Płatność i dostawa", icon: "creditCard" },
  { id: "reviews", label: "Opinie", icon: "star" },
  { id: "about", label: "O stronie", icon: "info" }
];

export const SHOPS = [
  {
    id: "sneakerdeal",
    fake: true,
    context: "Na Instagramie wyskoczyła ci reklama markowych butów sportowych za ułamek ceny. Kliknąłeś ją.",
    domain: "sneakerdeal-outlet.shop",
    name: "SneakerDeal",
    color: "#7c3aed",
    banner: "Mega wyprzedaż kończy się za 09:59 – zostały ostatnie sztuki!",
    product: { name: "Buty Air Classic", price: 199, oldPrice: 899 },
    sections: {
      contact: "Tylko formularz kontaktowy. Na stronie nie ma NIP-u, adresu firmy ani telefonu.",
      payment: "Płatność wyłącznie przelewem z góry na konto za granicą. Płatność kartą, BLIK-iem ani za pobraniem nie jest możliwa.",
      reviews: [
        { name: "Kasia", stars: 5, text: "Super sklep!!! Polecam 100%" },
        { name: "Piotr", stars: 5, text: "Szybka dostawa, super!" },
        { name: "Ola", stars: 5, text: "Najlepszy sklep, super ceny!!!" }
      ],
      reviewsNote: "Wszystkie opinie są z tego samego dnia, a w niezależnych porównywarkach sklepu w ogóle nie ma.",
      about: "Domenę zarejestrowano 11 dni temu. Regulamin jest krótki i przetłumaczony maszynowo."
    },
    flags: ["price", "contact", "payment", "reviews", "age", "pressure"],
    explanation: "Tutaj zebrały się prawie wszystkie sygnały ostrzegawcze: rabat ponad 75 %, brak danych firmy, płatność tylko z góry za granicę, opinie napisane jednego dnia, strona sprzed kilku dni i odliczanie, które ma cię zmusić do zakupu bez zastanowienia. Pieniądze by zniknęły, a buty nigdy by nie przyszły."
  },

  {
    id: "rychloshop",
    fake: false,
    context: "Chcesz kupić słuchawki. Znasz adres SzybkiegoSklepu i robiłeś tu już kilka razy zakupy.",
    domain: "www.szybkisklep.pl",
    name: "SzybkiSklep",
    color: "#ea580c",
    product: { name: "Słuchawki bezprzewodowe SoundGo", price: 399, oldPrice: 459 },
    sections: {
      contact: "SzybkiSklep sp. z o.o., NIP 527-123-45-67, ul. Dolna 12, Kraków. Infolinia i e-mail, sklepy stacjonarne w Krakowie i Warszawie.",
      payment: "Płatność kartą, BLIK, Apple Pay / Google Pay, za pobraniem i przy odbiorze osobistym. Zwrot towaru w ciągu 14 dni.",
      reviews: [
        { name: "Marcin", stars: 5, text: "Zamówione w poniedziałek, w środę w domu. Bez problemów." },
        { name: "Agnieszka", stars: 3, text: "Towar w porządku, ale kurier przyjechał dzień później." },
        { name: "Tomek", stars: 4, text: "Reklamacja załatwiona w tydzień, jestem zadowolony." }
      ],
      reviewsNote: "Ocena 4,6 na 5 z ponad 2000 opinii w niezależnej porównywarce. Sklep odpowiada też na krytyczne opinie.",
      about: "Na rynku od 2012 roku. Regulamin i zasady reklamacji są szczegółowe i po polsku."
    },
    flags: [],
    explanation: "To godny zaufania sklep: pełne dane firmy, kilka sposobów płatności, w tym za pobraniem, normalny rabat, długa historia i opinie, wśród których są też krytyczne. Dokładnie tak wygląda sklep, któremu możesz zaufać."
  },

  {
    id: "elektromax",
    fake: true,
    context: "W grupie na Facebooku ktoś udostępnił link: „Nowy telefon za jedną piątą ceny, szybko, zanim wyprzedadzą!”",
    domain: "elektromax24.store",
    name: "ElektroMax24",
    color: "#0891b2",
    product: { name: "Telefon Nova X Pro 256 GB", price: 899, oldPrice: 4499 },
    sections: {
      contact: "ElektroMax24, ul. Marszałkowska 1, Warszawa. Telefon +48 500 000 111.",
      payment: "Płatność z góry przelewem lub kryptowalutą (przy płatności kryptowalutą 10 % rabatu). Za pobraniem nie można.",
      reviews: [],
      reviewsNote: "Na stronie nie ma żadnych opinii. W niezależnym serwisie z opiniami sklep ma 2 oceny, obie na 1 gwiazdkę: „Zapłaciłem, a towar nie przyszedł.”",
      about: "Domenę zarejestrowano 3 tygodnie temu."
    },
    flags: ["price", "payment", "reviews", "age"],
    explanation: "Kontakt co prawda jest, ale adres może sobie wpisać każdy. Liczą się pozostałe sygnały: telefon za jedną piątą ceny, płatność tylko z góry albo kryptowalutą (pieniędzy nie da się odzyskać), negatywne opinie w innych miejscach w sieci i strona sprzed kilku tygodni."
  },

  {
    id: "cajovna",
    fake: false,
    context: "Koleżanka poleciła ci mały sklep internetowy z herbatą, w którym sama kupuje. Przysłała ci adres.",
    domain: "www.herbaciarnia-podlipa.pl",
    name: "Herbaciarnia Pod Lipą",
    color: "#15803d",
    product: { name: "Zielona herbata Sencha, 100 g", price: 34.9, oldPrice: null },
    sections: {
      contact: "Herbaciarnia Pod Lipą, Joanna Lipska, NIP 897-451-23-78, ul. Mickiewicza 5, Wrocław. Telefon i e-mail, stacjonarna herbaciarnia z godzinami otwarcia.",
      payment: "Płatność kartą, BLIK, przelewem lub za pobraniem. Odbiór osobisty w herbaciarni.",
      reviews: [
        { name: "Ewa", stars: 5, text: "Świetna herbata, w paczce był nawet odręcznie napisany liścik." },
        { name: "Bartek", stars: 4, text: "Dobra herbata, tylko dostawa trwała 4 dni." }
      ],
      reviewsNote: "Opinii jest tylko kilka, ale są różne, konkretne i z różnych miesięcy. Mały sklep nie ma tysięcy ocen.",
      about: "Sklep internetowy działa od 2016 roku jako uzupełnienie stacjonarnej herbaciarni."
    },
    flags: [],
    explanation: "Mały sklep z niewieloma opiniami może być zupełnie w porządku. Ma pełne dane właścicielki i sklep stacjonarny, normalne ceny, kilka sposobów płatności i działa od lat. Mało opinii samo w sobie nie jest sygnałem ostrzegawczym – podejrzane są przede wszystkim opinie, które wyglądają na zmyślone."
  },

  {
    id: "modastyle",
    fake: true,
    context: "Gdy szukałeś kurtki zimowej, wyszukiwarka pokazała ci reklamę sklepu, którego nigdy wcześniej nie widziałeś.",
    domain: "modastyle-sale.com",
    name: "ModaStyle",
    color: "#db2777",
    banner: "37 osób ogląda teraz ten produkt. Zostały ostatnie 2 sztuki!",
    product: { name: "Kurtka zimowa Nordic", price: 349, oldPrice: 399 },
    sections: {
      contact: "Tylko e-mail info@modastyle-sale.com. Firma, NIP ani adres nie są nigdzie podane.",
      payment: "Płatność kartą lub za pobraniem.",
      reviews: [
        { name: "Anna K.", stars: 5, text: "Niesamowita jakość, niesamowita cena, niesamowity sklep!" },
        { name: "Paweł M.", stars: 5, text: "Niesamowita kurtka, niesamowicie szybka dostawa!" },
        { name: "Justyna S.", stars: 5, text: "Niesamowite! Na pewno zamówię znowu, niesamowite ceny!" }
      ],
      reviewsNote: "Na stronie jest 120 opinii, wszystkie na 5 gwiazdek, napisane tym samym stylem i większość z tego samego dnia.",
      about: "Domena istnieje od 2 miesięcy. W regulaminie omyłkowo podano nazwę zupełnie innego sklepu."
    },
    flags: ["contact", "reviews", "age", "pressure"],
    explanation: "Ten sklep jest zdradliwy – cena wygląda normalnie i można płacić kartą albo za pobraniem. Zdradzają go jednak brak danych firmy, opinie pisane jedną ręką, krótka historia, skopiowany regulamin i fałszywe „37 osób ogląda teraz”. Takie sklepy często wysyłają tanie podróbki albo nic."
  }
];
