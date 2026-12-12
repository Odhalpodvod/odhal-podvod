// Scénáře pro modul "Podvodné SMS"
// from: "them" = zpráva od druhé strany, "notification" = systémové upozornění
// Volba: text = co žák vybírá, reply = co „napíše“, action = co „udělá“, next = další uzel
// Konec: verdict "good" (+2) / "ok" (+1) / "bad" (0)

export const SMS_SCENARIOS = [
  // ===== 1) Falešný doplatek za balík =====
  {
    id: "balik",
    contact: "+44 7700 900 123",
    contactInfo: "Neznámé zahraniční číslo",
    avatar: "help",
    context: "Čekáš balík se sluchátky z RychloShopu. Přijde ti tahle SMS.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "RychloPošta: Vaši zásilku nelze doručit kvůli nedoplacenému poštovnému (29 Kč). Uhraďte do 24 hodin, jinak bude vrácena odesílateli:",
            link: "rychloposta-cz.top/platba"
          }
        ],
        choices: [
          { text: "Kliknu na odkaz a zaplatím – je to jen 29 Kč", action: "Otevíráš odkaz a zadáváš údaje z karty…", next: "endPay" },
          { text: "Otevřu oficiální aplikaci RychloPošty a zkontroluju zásilku tam", action: "Kontroluješ zásilku v aplikaci dopravce…", next: "endCheck" },
          { text: "Smažu SMS a nahlásím ji jako spam", action: "Zpráva smazána a nahlášena", next: "endDelete" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Údaje z tvé karty má podvodník",
        title: "Naletěl jsi!",
        text: "Na falešné stránce bys zadal číslo karty. Podvodníkům nejde o 29 Kč – s údaji z karty pak zaplatí mnohem víc. Všimni si: SMS přišla ze zahraničního čísla (+44) a odkaz vede na rychloposta-cz.top, ne na rychloposta.cz."
      },
      endCheck: {
        end: true, verdict: "good", points: 2,
        chatNote: "V aplikaci žádný doplatek není – byl to podvod",
        title: "Výborně!",
        text: "Ověřit si informaci jinou, bezpečnou cestou je nejlepší reakce. V oficiální aplikaci uvidíš, že žádný doplatek neexistuje. Zahraniční číslo, spěch a podivná doména prozradily podvod."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Podvod odhalen",
        title: "Správně!",
        text: "Zahraniční číslo, malá částka, časový nátlak a odkaz na cizí doménu = typický podvod. Nahlášením spamu pomáháš operátorovi tyhle zprávy blokovat i ostatním."
      }
    }
  },

  // ===== 2) Pravá SMS od dopravce =====
  {
    id: "doruceni",
    contact: "RychloPošta",
    contactInfo: "Odesílatel SMS",
    avatar: "package",
    context: "Včera ti přišel e-mail z RychloShopu, že sluchátka jsou na cestě. Dnes ráno přijde tahle SMS.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "RychloPošta: Zásilka č. RP48213 od RychloShop bude doručena dnes mezi 10:00–14:00. Sledování zásilky:",
            link: "www.rychloposta.cz/sledovani/RP48213"
          }
        ],
        choices: [
          { text: "Je to v pořádku – počkám na kurýra", action: "Čekáš na kurýra…", next: "endWait" },
          { text: "Kliknu na odkaz a podívám se, kde zásilka je", action: "Otevíráš sledování zásilky…", next: "endTrack" },
          { text: "Je to podvod, smažu to", action: "Zpráva smazána", next: "endDelete" }
        ]
      },
      endWait: {
        end: true, verdict: "good", points: 2,
        chatNote: "Kurýr dorazil, sluchátka jsou doma!",
        title: "Správně, zpráva byla pravá!",
        text: "Zpráva odpovídá tvé skutečné objednávce, nic po tobě nechce (žádnou platbu ani údaje) a odkaz vede na pravou doménu rychloposta.cz. Pozor: jméno odesílatele SMS se dá podvrhnout – proto vždy rozhoduje obsah a doména."
      },
      endTrack: {
        end: true, verdict: "good", points: 2,
        chatNote: "Zásilka je na cestě k tobě",
        title: "V pořádku!",
        text: "Odkaz vede na pravou doménu rychloposta.cz a stránka po tobě nic nechce. Ještě bezpečnější zvyk ale je otevírat sledování přímo v aplikaci dopravce – pak nemusíš řešit, jestli je odkaz pravý."
      },
      endDelete: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Tahle zpráva byla pravá",
        title: "Zbytečná opatrnost",
        text: "Tahle SMS byla pravá: číslo zásilky odpovídá tvé objednávce, nic se neplatí a doména je rychloposta.cz. Smazáním jsi nic nepokazil, ale je dobré umět poznat i zprávu, které věřit můžeš."
      }
    }
  },

  // ===== 3) „Ahoj mami, mám nové číslo“ =====
  {
    id: "mama",
    contact: "+420 777 123 456",
    contactInfo: "Neuložené číslo",
    avatar: "help",
    context: "Mámu máš v telefonu uloženou jako „Máma“. Teď ti ale píše neznámé číslo.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "them", text: "Ahoj, to jsem já, máma 🙂 Rozbil se mi telefon, tohle je moje nové číslo. Ulož si ho." }
        ],
        choices: [
          { text: "Odepíšu: „Ahoj mami, jasně! Co se stalo?“", reply: "Ahoj mami, jasně, uložím 🙂 Co se stalo?", next: "money" },
          { text: "Zavolám mámě na její staré číslo", action: "Voláš na číslo „Máma“…", next: "endCallEarly" },
          { text: "Nebudu odpovídat", action: "Zprávu ignoruješ", next: "endIgnore" }
        ]
      },
      money: {
        messages: [
          { from: "them", text: "Spadl mi do vody 😩 Hele, potřebuju rychle pomoct. Musím dneska zaplatit fakturu, ale bankovnictví mi na novém mobilu ještě nejde." },
          { from: "them", text: "Můžeš mi poslat 4 800 Kč na tenhle účet? 1234567890/0000. Večer ti to vrátím, slibuju ❤️" }
        ],
        choices: [
          { text: "Pošlu peníze, je to přece máma", action: "Odesíláš 4 800 Kč…", next: "endPaid" },
          { text: "Zeptám se na něco, co ví jen máma", reply: "Jak se jmenuje náš pes? 🐶", next: "dodge" },
          { text: "Zavolám mámě na staré číslo", action: "Voláš na číslo „Máma“…", next: "endCall" }
        ]
      },
      dodge: {
        messages: [
          { from: "them", text: "Teď fakt nemám čas na blbosti 😤 Prosím tě, pošli to hned, jinak budu mít velký problém!" }
        ],
        choices: [
          { text: "Dobře, tak to pošlu", action: "Odesíláš 4 800 Kč…", next: "endPaid" },
          { text: "To je divné. Zavolám mámě na staré číslo", action: "Voláš na číslo „Máma“…", next: "endCallSmart" }
        ]
      },
      endPaid: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Peníze jsou pryč",
        title: "Naletěl jsi!",
        text: "Tohle je podvod „Ahoj mami“: nové číslo, výmluva, proč nemůže platit sama, spěch a žádost o peníze. Máma o ničem nevěděla. Peníze poslané podvodníkovi se většinou už nevrátí."
      },
      endCallEarly: {
        end: true, verdict: "good", points: 2,
        chatNote: "Máma: „Jaké nové číslo? Já mám pořád to staré!“",
        title: "Výborně!",
        text: "Máma ti to zvedla na starém čísle a o žádném novém neví. Ověřit si to přes starý známý kontakt je nejlepší obrana – a hned můžeš mámu varovat, že někdo píše jejím jménem."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Máma: „Já ti nic nepsala!“",
        title: "Správně!",
        text: "Máma o ničem neví – byl to podvodník. Kdykoliv někdo z „nového čísla“ chce peníze, vždy mu zavolej na staré číslo nebo se zeptej osobně."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Máma: „Já ti nic nepsala!“",
        title: "Výborně!",
        text: "Kontrolní otázka byla skvělý nápad. Podvodník na ni neuměl odpovědět a začal tlačit – to je jasný signál. Máma po telefonu potvrdila, že nic nepsala."
      },
      endIgnore: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Konverzace skončila",
        title: "Nic se nestalo",
        text: "Nenaletěl jsi, ale ještě lepší je zavolat mámě na staré číslo. Ověříš si to a zároveň ji varuješ, že někdo zneužívá její jméno – podvodník může psát i dalším lidem z rodiny."
      }
    }
  },

  // ===== 4) Falešná výhra =====
  {
    id: "vyhra",
    contact: "INFO-VYHRA",
    contactInfo: "Odesílatel SMS",
    avatar: "gift",
    context: "Do žádné soutěže ses v poslední době nepřihlásil.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "🎉 GRATULUJEME! Vaše číslo bylo vylosováno ve vánoční soutěži a vyhrává mobil v hodnotě 30 000 Kč! Výhru si vyzvedněte do 2 hodin:",
            link: "vyhra-darek.win/vyzvednout"
          },
          { from: "them", text: "Stačí jen uhradit poštovné 49 Kč 📦" }
        ],
        choices: [
          { text: "Kliknu a vyzvednu výhru", action: "Otevíráš odkaz a zadáváš údaje z karty…", next: "endClick" },
          { text: "Odepíšu „STOP“, ať mi už nepíšou", reply: "STOP", next: "endStop" },
          { text: "Smažu a nahlásím jako spam", action: "Zpráva smazána a nahlášena", next: "endDelete" }
        ]
      },
      endClick: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Místo mobilu ti začaly mizet peníze z účtu",
        title: "Naletěl jsi!",
        text: "Do žádné soutěže ses nepřihlásil, takže nemůžeš nic vyhrát. Na stránce chtěli údaje z karty kvůli „poštovnému“ – a pak ti můžou strhávat peníze třeba i za skryté předplatné."
      },
      endStop: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Za hodinu přišly další 3 „výhry“…",
        title: "Ujde to",
        text: "Lepší než kliknout, ale odpovědí podvodníkům potvrdíš, že tvoje číslo je aktivní a někdo ho čte. Pak ti můžou chodit další podvodné zprávy. Na podvodné SMS radši vůbec neodpovídej."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Podvod odhalen",
        title: "Správně!",
        text: "Výhra v soutěži, do které ses nepřihlásil + časový limit + platba „poštovného“ přes odkaz = jasný podvod. Smazat a nahlásit je ta nejlepší reakce."
      }
    }
  },

  // ===== 5) Kamarád chce ověřovací kód =====
  {
    id: "kod",
    contact: "Tomáš",
    contactInfo: "Kamarád ze třídy",
    avatar: "user",
    context: "Nikam se teď nepřihlašuješ. Najednou ti přijde SMS s kódem a hned potom zpráva od kamaráda Tomáše.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "notification", text: "SMS od Kamarádi: Váš ověřovací kód je 482913. Kód nikomu nesdělujte. Nežádali jste o něj? Ignorujte tuto zprávu." },
          { from: "them", text: "Čau 👋 sorry, omylem jsem při přihlašování napsal tvoje číslo místo mýho 🙈 Přišel ti tam kód? Můžeš mi ho prosím poslat?" }
        ],
        choices: [
          { text: "Pošlu mu ten kód, je to kamarád", reply: "Jasně, je to 482913 👍", next: "endSent" },
          { text: "Zeptám se, na co ho potřebuje", reply: "Na co ho potřebuješ? 🤔", next: "push" },
          { text: "Kód nepošlu, Tomášovi zavolám a změním si heslo", action: "Voláš Tomášovi…", next: "endGood" }
        ]
      },
      push: {
        messages: [
          { from: "them", text: "No abych se mohl přihlásit 😅 Pošli to rychle prosím, za minutu to vyprší!" }
        ],
        choices: [
          { text: "Dobře, pošlu ho", reply: "Ok, 482913", next: "endSent" },
          { text: "Nepošlu. Zavolám mu a změním si heslo", action: "Voláš Tomášovi…", next: "endGood" }
        ]
      },
      endSent: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Byl jsi odhlášen ze svého účtu Kamarádi",
        title: "Účet je pryč!",
        text: "Kód nebyl pro Tomáše, ale pro přihlášení do TVÉHO účtu. Tomášův účet už nejspíš ovládá útočník a pomocí něj krade další účty. Teď ti změní heslo a začne psát tvým kamarádům – a celé se to opakuje."
      },
      endGood: {
        end: true, verdict: "good", points: 2,
        chatNote: "Tomáš: „Cože? Já ti nic nepsal… asi mi někdo ukradl účet!“",
        title: "Výborně!",
        text: "Ověřovací kód nikdy nikomu neposílej – ani kamarádovi, ani „podpoře“. Přišel ti proto, že se někdo snažil přihlásit do tvého účtu. Tomášovi jsi pomohl zjistit, že mu ukradli účet, a sobě sis pro jistotu změnil heslo."
      }
    }
  }
];