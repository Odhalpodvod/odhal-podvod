// Scénáře pro cvičení „Nebezpečné soubory a aktualizace“
// window.type: popup | explorer | site | settings | chat  (jak simulované okno vypadá)
// details: skryté informace, které se ukážou po kliknutí na „Zobrazit podrobnosti“
// choices: reakce – verdict "good" (+2) / "ok" (+1) / "bad" (0)
// Tlačítka v okně (buttons) jsou klikatelná a vedou na volbu s daným indexem (choice)

export const FILE_SCENARIOS = [
  {
    id: "scareware",
    context: "Díváš se na seriál na neznámém webu zdarma. Najednou přes celou obrazovku vyskočí tohle okno a začne pípat.",
    window: {
      type: "popup",
      title: "Ochrana systému",
      heading: "VÁŠ POČÍTAČ JE NAPADEN!",
      text: "Bylo nalezeno 5 virů. Vaše hesla, fotky a bankovní údaje jsou v ohrožení. Okamžitě zavolejte technickou podporu na čísle +420 800 123 456. Nevypínejte počítač!",
      buttons: [
        { label: "Zavolat podporu", choice: 0 },
        { label: "Spustit čištění", choice: 1 }
      ]
    },
    details: [
      ["Kdo okno zobrazil", "Webová stránka v prohlížeči – ne antivirus ani systém"],
      ["Adresa stránky", "https://system-ochrana-alert.top"],
      ["Co se stane po kliknutí na „Spustit čištění“", "Stáhne se soubor cleaner_pro.exe"]
    ],
    choices: [
      {
        text: "Zavolám na číslo technické podpory",
        verdict: "bad", points: 0,
        title: "Naletěl jsi",
        explanation: "Na druhé straně je podvodník. Přesvědčí tě, ať si nainstaluješ program pro „vzdálenou pomoc“, a pak ovládne tvůj počítač nebo po tobě chce zaplatit za falešné čištění. Skutečná podpora ti nikdy sama nevolá přes vyskakovací okno."
      },
      {
        text: "Kliknu na „Spustit čištění“",
        verdict: "bad", points: 0,
        title: "Naletěl jsi",
        explanation: "Tlačítko stáhne „čisticí program“, který je sám virem. Tohle je tzv. scareware – strašení, které tě má donutit něco stáhnout nebo zaplatit."
      },
      {
        text: "Zavřu kartu (případně celý prohlížeč) a nic nestahuju",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Webová stránka nemůže zjistit, jestli máš v počítači viry – je to jen strašení. Stačí zavřít kartu. Když nejde zavřít, ukonči celý prohlížeč (Ctrl+Shift+Esc → Správce úloh). Pokud se bojíš, spusť kontrolu ve svém vlastním antiviru."
      }
    ]
  },

  {
    id: "faktura",
    context: "Ráno jsi otevřel e-mail od neznámé „účetní firmy“ a stáhl přílohu. Teď ji vidíš ve složce Stažené soubory.",
    window: {
      type: "explorer",
      title: "Stažené soubory",
      files: [
        { name: "rozvrh_tyden_49.pdf", type: "Dokument PDF", size: "180 kB" },
        { name: "faktura_2026_11.pdf", type: "Aplikace", size: "2,1 MB", highlight: true },
        { name: "fotky_vylet.zip", type: "Komprimovaná složka", size: "48 MB" }
      ]
    },
    details: [
      ["Skutečný název souboru", "faktura_2026_11.pdf.exe"],
      ["Typ souboru", "Aplikace (.exe) – program, ne dokument"],
      ["Odkud soubor je", "Příloha e-mailu od neznámého odesílatele"]
    ],
    choices: [
      {
        text: "Otevřu ho – je to přece PDF",
        verdict: "bad", points: 0,
        title: "Naletěl jsi",
        explanation: "Windows ve výchozím nastavení skrývá přípony souborů, takže vidíš jen „faktura_2026_11.pdf“. Ve skutečnosti soubor končí na .exe – je to program. Po spuštění by mohl zašifrovat tvoje soubory a chtít výkupné (ransomware)."
      },
      {
        text: "Nechám ho ve složce, nic s ním nedělám",
        verdict: "ok", points: 1,
        title: "Ujde to",
        explanation: "Dokud soubor nespustíš, nic neudělá. Ale může ho omylem otevřít někdo jiný nebo ty sám za týden. Lepší je ho smazat a e-mail nahlásit jako phishing."
      },
      {
        text: "Smažu ho a e-mail nahlásím jako podvodný",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Ve sloupci Typ je „Aplikace“, ne „Dokument PDF“ – to prozradí, že jde o program. Tip: zapni si v Průzkumníku zobrazování přípon (Zobrazit → Přípony názvů souborů), pak podobné triky uvidíš hned."
      }
    ]
  },

  {
    id: "fake-update",
    context: "Na webu s filmy zdarma chceš pustit video. Místo něj se objeví tahle zpráva.",
    window: {
      type: "site",
      title: "Filmy-online-zdarma",
      url: "https://filmy-online-zdarma.net/prehrat",
      heading: "Váš přehrávač videa je zastaralý",
      text: "Pro přehrání tohoto videa je nutné nainstalovat nejnovější verzi přehrávače. Aktualizace trvá jen 30 sekund.",
      buttons: [{ label: "Stáhnout aktualizaci", choice: 0 }]
    },
    details: [
      ["Stahovaný soubor", "VideoPlayer_Update.exe"],
      ["Odkud se stahuje", "https://video-codec-update.xyz"],
      ["Vydavatel", "Neznámý vydavatel (soubor není podepsaný)"]
    ],
    choices: [
      {
        text: "Stáhnu a nainstaluju aktualizaci",
        verdict: "bad", points: 0,
        title: "Naletěl jsi",
        explanation: "Moderní prohlížeče přehrají video samy, žádný přehrávač stahovat nemusíš. „Aktualizace“ z neznámého webu je jeden z nejčastějších způsobů, jak se do počítače dostane malware."
      },
      {
        text: "Stáhnu ji, ale nainstaluju až večer",
        verdict: "bad", points: 0,
        title: "Pořád riziko",
        explanation: "Problém není v čase instalace, ale v souboru samotném. Pochází z neznámé domény od neznámého vydavatele – neinstaluj ho nikdy."
      },
      {
        text: "Zavřu stránku – aktualizace instaluju jen přes nastavení systému nebo obchod s aplikacemi",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Skutečné aktualizace přicházejí přes nastavení systému, obchod s aplikacemi nebo přímo z programu, který používáš. Nikdy přes vyskakovací okno na webu."
      }
    ]
  },

  {
    id: "system-update",
    context: "Sám sis otevřel Nastavení počítače, protože ti systém včera hlásil, že čeká aktualizace.",
    window: {
      type: "settings",
      title: "Nastavení – Aktualizace systému",
      heading: "K dispozici je bezpečnostní aktualizace",
      text: "Kumulativní bezpečnostní aktualizace (prosinec 2026). Opravuje 14 bezpečnostních chyb. Po instalaci bude potřeba restartovat počítač.",
      buttons: [{ label: "Nainstalovat", choice: 0 }]
    },
    details: [
      ["Kde se zpráva zobrazila", "V Nastavení systému, které sis otevřel sám"],
      ["Vydavatel", "Výrobce operačního systému (ověřený podpis)"],
      ["Velikost", "640 MB"]
    ],
    choices: [
      {
        text: "Nainstaluju aktualizaci",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Tohle je skutečná aktualizace – zobrazila se v Nastavení, které sis otevřel sám, a je od ověřeného vydavatele. Bezpečnostní aktualizace opravují díry, přes které se útočníci dostávají do počítače, takže je instaluj co nejdřív."
      },
      {
        text: "Odložím ji na neurčito, restartování mě zdržuje",
        verdict: "ok", points: 1,
        title: "Ujde to, ale je to riziko",
        explanation: "Aktualizace byla pravá. Dokud ji nenainstaluješ, zůstávají v počítači známé bezpečnostní chyby, které útočníci aktivně zneužívají. Odložit o pár hodin je v pohodě, odkládat týdny už ne."
      },
      {
        text: "Je to podvod – aktualizace si radši úplně vypnu",
        verdict: "bad", points: 0,
        title: "Tohle byla pravá aktualizace",
        explanation: "Vypnout aktualizace je jedna z nejhorších věcí, které můžeš pro bezpečnost udělat. Rozdíl je v tom, kde se zpráva zobrazí: v Nastavení systému je to v pořádku, ve vyskakovacím okně na webu ne."
      }
    ]
  },

  {
    id: "crack",
    context: "V herním chatu ti neznámý hráč poslal odkaz na prémiovou verzi hry zdarma.",
    window: {
      type: "chat",
      title: "Herní chat – #obecne",
      author: "ProGamer_2009",
      text: "BlockCraft Premium úplně ZDARMA!! Stáhni si to tady, funguje to 100 %. Jen před spuštěním vypni antivirus, jinak to nepůjde nainstalovat.",
      file: { name: "blockcraft_premium_free.zip", size: "12 MB" },
      buttons: [{ label: "Stáhnout", choice: 0 }]
    },
    details: [
      ["Obsah archivu", "launcher.exe, readme.txt"],
      ["Co je v readme.txt", "„Před spuštěním vypněte antivirus a ochranu v reálném čase.“"],
      ["Odesílatel", "Účet založený před 2 dny, poslal stejnou zprávu do 15 kanálů"]
    ],
    choices: [
      {
        text: "Stáhnu to a na chvíli vypnu antivirus",
        verdict: "bad", points: 0,
        title: "Naletěl jsi",
        explanation: "Žádost o vypnutí antiviru je největší varovný signál – program ví, že by ho antivirus zastavil. „Cracky“ a hry zdarma často obsahují programy, které kradou hesla, herní účty nebo uložené platební karty."
      },
      {
        text: "Stáhnu to, ale antivirus nechám zapnutý",
        verdict: "bad", points: 0,
        title: "Pořád velké riziko",
        explanation: "Antivirus nepozná všechno, hlavně nové viry. Soubor od neznámého účtu, který rozesílá stejnou zprávu do desítek kanálů, vůbec nestahuj."
      },
      {
        text: "Nestáhnu to a zprávu nahlásím moderátorům",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Placené hry stahuj jen z oficiálních obchodů. Neznámý účet, „zdarma“ a „vypni antivirus“ je klasický způsob šíření malwaru. Nahlášením ochráníš i ostatní hráče."
      }
    ]
  },

  {
    id: "school-pdf",
    context: "Ve školním systému jsi sám klikl na „Stáhnout zadání“ u úkolu z matematiky. Soubor se uložil do Stažených souborů.",
    window: {
      type: "explorer",
      title: "Stažené soubory",
      files: [
        { name: "ukol_matematika.pdf", type: "Dokument PDF", size: "240 kB", highlight: true },
        { name: "rozvrh_tyden_49.pdf", type: "Dokument PDF", size: "180 kB" }
      ]
    },
    details: [
      ["Skutečný název souboru", "ukol_matematika.pdf"],
      ["Typ souboru", "Dokument PDF"],
      ["Odkud soubor je", "https://skola-priklad.cz – stáhl sis ho sám"]
    ],
    choices: [
      {
        text: "Otevřu ho",
        verdict: "good", points: 2,
        title: "Správně",
        explanation: "Soubor sis stáhl sám ze školního systému, typ je opravdu „Dokument PDF“ a přípona sedí. Takový soubor je v pořádku."
      },
      {
        text: "Smažu ho – přílohy jsou vždycky nebezpečné",
        verdict: "ok", points: 1,
        title: "Zbytečná opatrnost",
        explanation: "Ne každý soubor je nebezpečný. Důležité je odkud je a jaký má skutečný typ. Tady bylo všechno v pořádku – a úkol teď nemáš."
      },
      {
        text: "Napíšu učitelce, jestli to opravdu poslala",
        verdict: "ok", points: 1,
        title: "Neuškodí, ale tady to nebylo potřeba",
        explanation: "Ověřovat si věci jinou cestou je dobrý zvyk. Tady sis ale soubor stáhl sám ze školního systému, takže bylo jasné, odkud je."
      }
    ]
  }
];
