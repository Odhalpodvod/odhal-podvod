// Scénáře pro cvičení „Podvodné hovory a QR kódy“
// kind: "call" = telefonát (rozhovor se větví), "qr" = QR kód, který se dá naskenovat
// Uzly (nodes): lines = co říká volající, choices = tvoje reakce (reply = co řekneš, action = co uděláš)
// Konec: end: true, verdict "good" (+2) / "ok" (+1) / "bad" (0)

export const CALL_SCENARIOS = [
  // ===== 1) Falešný bankéř =====
  {
    id: "bankar",
    kind: "call",
    context: "Je čtvrtek odpoledne. Na displeji se ti ukáže číslo, které vypadá jako zákaznická linka tvé banky.",
    caller: { name: "BankaPlus", number: "+420 800 100 200" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Dobrý den, tady Martin Novák z bezpečnostního oddělení BankaPlus.",
          "Zaznamenali jsme podezřelou platbu 12 480 Kč z vašeho účtu do zahraničí. Provedl jste ji vy?"
        ],
        choices: [
          { text: "„Ne, to jsem nebyl!“", reply: "Ne, to jsem nebyl!", next: "code" },
          { text: "Zavěsím a zavolám bance sám na číslo ze zadní strany karty", action: "Zavěšuješ a voláš na číslo ze zadní strany karty…", next: "endCallback" }
        ]
      },
      code: {
        lines: [
          "Dobře, platbu hned zablokujeme. Abych ověřil, že mluvím opravdu s vámi, přijde vám teď SMS s kódem. Nadiktujte mi ho prosím."
        ],
        choices: [
          { text: "Nadiktuju kód z SMS", reply: "Kód je 739 204.", next: "endCode" },
          { text: "„Proč by banka potřebovala můj kód?“", reply: "Kód vám nedám. Proč by ho banka potřebovala?", next: "pressure" },
          { text: "Zavěsím a zavolám do banky sám", action: "Zavěšuješ a voláš na oficiální linku banky…", next: "endCallback" }
        ]
      },
      pressure: {
        lines: [
          "Nemáme čas, peníze vám právě odcházejí z účtu! Pokud kód hned nenadiktujete, banka za ztrátu neručí."
        ],
        choices: [
          { text: "Dobře, tak ho nadiktuju", reply: "Dobře… je to 739 204.", next: "endCode" },
          { text: "Zavěsím a zavolám na oficiální linku", action: "Zavěšuješ a voláš na oficiální linku banky…", next: "endCallbackSmart" }
        ]
      },
      endCode: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Z účtu právě odešlo 48 000 Kč",
        title: "Naletěl jsi",
        explanation: "Kód z SMS ve skutečnosti potvrzoval platbu, kterou zadával podvodník. Číslo volajícího se dá snadno podvrhnout (tzv. spoofing), takže i když na displeji vidíš číslo banky, nemusí volat banka. Skutečná banka po tobě kódy, PIN ani hesla nikdy nechce."
      },
      endCallback: {
        end: true, verdict: "good", points: 2,
        chatNote: "Banka: „Žádnou podezřelou platbu nevidíme. Nikdo od nás vám nevolal.“",
        title: "Výborně",
        explanation: "Zavěsit a zavolat bance sám na číslo, které znáš (ze zadní strany karty nebo z webu banky), je nejlepší obrana. Číslo na displeji se dá podvrhnout, ale tvůj vlastní hovor na oficiální linku ne."
      },
      endCallbackSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Banka: „Nikdo od nás vám nevolal. Dobře, že jste kód nedal.“",
        title: "Správně",
        explanation: "Otázka, proč by banka potřebovala tvůj kód, byla přesná – podvodník neměl odpověď a začal tlačit. Spěch a strašení („peníze vám odcházejí!“) jsou typické znaky podvodného hovoru."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Hovor odmítnut",
        title: "Nic se nestalo",
        explanation: "Odmítnout hovor je bezpečné. Pokud si ale nejsi jistý, jestli banka něco neřeší, zavolej jí sám na číslo ze zadní strany karty – tak zjistíš pravdu bez rizika."
      }
    }
  },

  // ===== 2) Přelepený QR kód na parkovacím automatu =====
  {
    id: "parkovani",
    kind: "qr",
    context: "Parkuješ s rodiči v centru a chceš zaplatit parkovné. Na automatu je nálepka s QR kódem.",
    scene: {
      place: "Parkovací automat – zóna B",
      sticker: "Plaťte rychle a bez drobných – naskenujte QR kód",
      look: "Při bližším pohledu: nálepka je přelepená přes původní QR kód a jeden roh se odlepuje."
    },
    url: "https://parkovani-centrum-platba.com/zona-b",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Otevřu odkaz a zaplatím kartou", action: "Otevíráš stránku a zadáváš údaje z karty…", next: "endPay" },
          { text: "Zaplatím v oficiální aplikaci města nebo přímo na automatu", action: "Platíš v oficiální aplikaci…", next: "endOfficial" },
          { text: "Nezaplatím vůbec, dneska to risknu", action: "Odcházíš bez zaplacení…", next: "endSkip" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Na kartě se objevily 3 neznámé platby",
        title: "Naletěl jsi",
        explanation: "Podvodníci lepí vlastní QR kódy přes ty pravé (tzv. quishing). Stránka vypadala jako platba parkovného, ale data z karty šla podvodníkům. Prozradila to doména parkovani-centrum-platba.com, která nepatří městu, a nálepka přelepená přes původní kód."
      },
      endOfficial: {
        end: true, verdict: "good", points: 2,
        chatNote: "Parkovné zaplaceno přes oficiální aplikaci",
        title: "Správně",
        explanation: "U plateb je nejbezpečnější použít oficiální aplikaci nebo automat přímo. Když je QR kód nalepený jako nálepka, přelepený nebo vede na podivnou doménu, nepoužívej ho. A klidně dej vědět provozovateli parkoviště."
      },
      endSkip: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Za stěračem je pokuta",
        title: "Podvodu ses vyhnul, ale…",
        explanation: "Podvodníkům jsi nic nedal, ale parkovné se platit musí. Správné řešení je zaplatit jinou, bezpečnou cestou – v oficiální aplikaci nebo přímo na automatu."
      }
    }
  },

  // ===== 3) Falešná technická podpora =====
  {
    id: "podpora",
    kind: "call",
    context: "Večer ti volá neznámé zahraniční číslo. Mluví česky s cizím přízvukem.",
    caller: { name: "Neznámé číslo", number: "+44 20 7946 0321" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Dobrý večer, tady technická podpora vašeho operačního systému.",
          "Váš počítač nám posílá chybová hlášení – je napaden virem, který krade hesla. Pomůžu vám ho zdarma odstranit."
        ],
        choices: [
          { text: "„A co mám udělat?“", reply: "A co mám udělat?", next: "install" },
          { text: "„Výrobce systému mi přece nevolá.“ A zavěsím.", reply: "Výrobce systému mi přece sám nevolá. Na shledanou.", next: "endHangup" }
        ]
      },
      install: {
        lines: [
          "Otevřete prosím prohlížeč a stáhněte si program pro vzdálenou pomoc. Pak mi nadiktujte číslo, které se vám zobrazí, a já se připojím."
        ],
        choices: [
          { text: "Stáhnu program a nadiktuju číslo", reply: "Dobře, číslo je 482 113 907.", next: "bank" },
          { text: "Odmítnu a zavěsím", reply: "To dělat nebudu. Na shledanou.", next: "endHangupLate" }
        ]
      },
      bank: {
        lines: [
          "Výborně, jsem připojený. Vidím, že virus se dostal i k vašemu bankovnictví. Přihlaste se prosím do banky, ať můžu zkontrolovat, jestli jsou peníze v pořádku."
        ],
        choices: [
          { text: "Přihlásím se do bankovnictví", action: "Přihlašuješ se do bankovnictví, zatímco technik sleduje obrazovku…", next: "endBank" },
          { text: "Hned odpojím počítač od internetu a zavěsím", action: "Vytahuješ kabel, vypínáš Wi-Fi a zavěšuješ…", next: "endDisconnect" }
        ]
      },
      endBank: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Z účtu odešly všechny peníze",
        title: "Naletěl jsi",
        explanation: "Přes program pro vzdálenou pomoc viděl podvodník celou tvou obrazovku a mohl ovládat počítač. Když ses přihlásil do banky, převedl si peníze. Výrobci systémů, antivirů ani banky nikomu sami nevolají kvůli virům."
      },
      endDisconnect: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Počítač odpojen – podvodník ztratil přístup",
        title: "Na poslední chvíli",
        explanation: "Odpojení od internetu bylo správné – podvodník ztratil přístup. Ale program pro vzdálený přístup už v počítači je: odinstaluj ho, změň hesla z jiného zařízení a nech počítač zkontrolovat. Nejlepší je takový hovor ukončit hned na začátku."
      },
      endHangup: {
        end: true, verdict: "good", points: 2,
        chatNote: "Hovor ukončen",
        title: "Výborně",
        explanation: "Přesně tak. Výrobce systému ani antiviru ti nikdy sám nezavolá, že máš virus – nemá jak to vědět. Každý takový hovor je podvod."
      },
      endHangupLate: {
        end: true, verdict: "good", points: 2,
        chatNote: "Hovor ukončen",
        title: "Správně",
        explanation: "Žádost o instalaci programu pro vzdálenou pomoc je jasný signál podvodu. Nikdy nikomu, kdo ti sám zavolal, nedovol připojit se k tvému počítači."
      },
      endDecline: {
        end: true, verdict: "good", points: 2,
        chatNote: "Hovor odmítnut",
        title: "Správně",
        explanation: "Neznámé zahraniční číslo večer? Odmítnout je v pořádku. Pokud by šlo o něco důležitého, volající ti nechá zprávu nebo se ozve jinak."
      }
    }
  },

  // ===== 4) QR kód s menu v restauraci (pravý) =====
  {
    id: "menu",
    kind: "qr",
    context: "Sedíš s kamarády v restauraci U Lípy. Na stole je stojánek s logem restaurace a QR kódem na menu.",
    scene: {
      place: "Restaurace U Lípy – stůl 7",
      sticker: "Naše menu – naskenujte QR kód",
      look: "QR kód je vytištěný přímo na stojánku s logem restaurace, nic není přelepené."
    },
    url: "https://menu.restaurace-ulipy.cz/stul-7",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Otevřu menu", action: "Otevíráš menu…", next: "endOpen" },
          { text: "Požádám obsluhu o papírové menu", action: "Voláš obsluhu…", next: "endPaper" }
        ]
      },
      endOpen: {
        end: true, verdict: "good", points: 2,
        chatNote: "Menu se otevřelo – nic po tobě nechce",
        title: "Správně",
        explanation: "QR kód je vytištěný přímo na stojánku restaurace, nic není přelepené a doména restaurace-ulipy.cz odpovídá názvu podniku. Menu po tobě nechce žádné údaje. Tady je všechno v pořádku."
      },
      endPaper: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Číšník přinesl papírové menu",
        title: "V pořádku, ale nebylo to nutné",
        explanation: "Opatrnost neuškodí, ale tenhle QR kód byl pravý – vytištěný na stojánku s logem a vedoucí na doménu restaurace. Pozor si dávej hlavně na nálepky přelepené přes jiné kódy a na stránky, které chtějí platbu nebo přihlášení."
      }
    }
  },

  // ===== 5) Napodobený hlas táty =====
  {
    id: "tata",
    kind: "call",
    context: "Volá ti neznámé číslo. Hlas v telefonu zní přesně jako tvůj táta, jen je hodně rozrušený.",
    caller: { name: "Neznámé číslo", number: "+420 608 552 914" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Ahoj, to jsem já, táta. Volám z cizího telefonu, můj se rozbil.",
          "Měl jsem nehodu autem a potřebuju hned zaplatit 20 000 Kč, jinak mě nepustí. Pošli to prosím na účet, co ti nadiktuju. A mámě nic neříkej, ať se nebojí."
        ],
        choices: [
          { text: "Pošlu peníze, zní to přesně jako táta", action: "Posíláš 20 000 Kč…", next: "endPay" },
          { text: "„Jak se jmenoval náš první pes?“", reply: "Počkej, jak se jmenoval náš první pes?", next: "dodge" },
          { text: "Zavěsím a zavolám tátovi na jeho uložené číslo", action: "Zavěšuješ a voláš na číslo „Táta“…", next: "endCall" }
        ]
      },
      dodge: {
        lines: [
          "Na tohle teď fakt není čas! Prosím tě, pošli ty peníze, je to hrozně důležité!"
        ],
        choices: [
          { text: "Dobře, pošlu je", action: "Posíláš 20 000 Kč…", next: "endPay" },
          { text: "Zavěsím a zavolám tátovi na jeho číslo", action: "Zavěšuješ a voláš na číslo „Táta“…", next: "endCallSmart" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Táta: „Jaká nehoda? Jsem v práci.“",
        title: "Naletěl jsi",
        explanation: "Podvodníci dnes umí pomocí umělé inteligence napodobit hlas podle pár vteřin nahrávky – třeba z videa na sociálních sítích. Nové číslo, nehoda, spěch a „nic neříkej mámě“ jsou přesně ty signály, kterým se nedá věřit, i když hlas zní povědomě."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Táta: „Nic se mi nestalo, jsem v práci. Dobře, žes mi zavolal.“",
        title: "Výborně",
        explanation: "Zavolat zpátky na číslo, které máš uložené, je nejjistější způsob, jak si to ověřit. Hlas se dá napodobit, ale tvůj vlastní hovor na tátovo číslo ne."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Táta: „Nic se mi nestalo, jsem v práci.“",
        title: "Správně",
        explanation: "Kontrolní otázka byla skvělý nápad – podvodník na ni neuměl odpovědět a začal tlačit. Můžete si v rodině domluvit i tajné „heslo“ pro podobné situace."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Hovor odmítnut",
        title: "Nic se nestalo",
        explanation: "Odmítnout neznámé číslo je bezpečné. Kdyby se ti pak ozval někdo, kdo tvrdí, že je táta, vždy si to ověř zavoláním na jeho uložené číslo."
      }
    }
  }
];
