// Pořadí určuje, jak se moduly odemykají
export const MODULES = [
  {
    id: "email",
    icon: "mail",
    title: "Podvodné e-maily",
    desc: "Projdi falešnou schránku a odhal phishingové e-maily.",
    path: "/email"
  },
  {
    id: "web",
    icon: "globe",
    title: "Falešné weby",
    desc: "Poznáš, jestli je přihlašovací stránka pravá, nebo podvrh?",
    path: "/web"
  },
  {
    id: "hesla",
    icon: "key",
    title: "Silná hesla",
    desc: "Vyzkoušej, za jak dlouho by šlo tvoje heslo prolomit.",
    path: "/hesla"
  },
  {
    id: "sms",
    icon: "message",
    title: "Podvodné SMS",
    desc: "Balík čeká na doplatek? Mami, mám nové číslo? Rozhodni se správně.",
    path: "/sms"
  },
  {
    id: "eshop",
    icon: "cart",
    title: "Falešné e-shopy",
    desc: "Prověř obchod dřív, než zaplatíš. Kontakty, platby, recenze a stáří webu.",
    path: "/eshop"
  },
  {
    id: "soubory",
    icon: "fileWarning",
    title: "Nebezpečné soubory",
    desc: "Podezřelé přílohy, falešné aktualizace a okna „váš počítač je napaden“.",
    path: "/soubory"
  },
  {
    id: "hovory",
    icon: "phone",
    title: "Hovory a QR kódy",
    desc: "Telefonát „z banky“ a podvržené QR kódy na parkovacích automatech.",
    path: "/hovory"
  },
  {
    id: "final",
    icon: "briefcase",
    title: "Den v kanceláři",
    desc: "Závěrečná výzva na čas – všechno dohromady. Na konci certifikát.",
    path: "/final",
    final: true
  }
];
