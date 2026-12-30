export const WEB_INTRO = {
  main: "cloverbank.ie",
  path: "/login",
  tlds: ".ie, .com…",
  fakeUrl: "cloverbank.ie.account-verify.com",
  fakeOwner: "account-verify.com",
  typo1: "c1overbank.ie",
  typo2: "swiftsh0p.ie"
};

export const SITES = [
  {
    id: "banka-falesna",
    fake: true,
    url: "https://cloverbank.ie.account-verify.com/login",
    context: "You got an email from “CloverBank” saying you must verify your account. You clicked the link in the email and this page opened.",
    tabTitle: "CloverBank – Log in",
    page: {
      brand: "CloverBank",
      logo: "landmark",
      color: "#0f766e",
      heading: "Log in to online banking",
      notice: "Your account has been temporarily restricted. Verify your details to restore access.",
      fields: [
        { label: "User name", value: "student2026" },
        { label: "Password", value: "••••••••••" },
        { label: "Card number", value: "4111 •••• •••• 1234" }
      ],
      button: "Log in and verify",
      footer: "© CloverBank plc – All rights reserved"
    },
    explanation: "The page looks exactly like the bank, but it belongs to the domain account-verify.com. “cloverbank.ie” is only at the start as a subdomain to confuse you. The padlock is there because scammers can get HTTPS too. And on top of that: a bank never asks for your card number when you log in."
  },

  {
    id: "skola-prava",
    fake: false,
    url: "https://mail.school-example.ie/login",
    context: "You want to check your school email. You typed the address into the browser yourself.",
    tabTitle: "School mail – Log in",
    page: {
      brand: "Example Secondary School – School mail",
      logo: "graduation",
      color: "#1d4ed8",
      heading: "Log in to school mail",
      fields: [
        { label: "School email", value: "student@school-example.ie" },
        { label: "Password", value: "••••••••••" }
      ],
      button: "Log in",
      footer: "Example Secondary School · IT department"
    },
    explanation: "The page belongs to the domain school-example.ie – your school. “mail” is just a subdomain the school created itself. And you typed the address yourself – it didn't arrive in a suspicious message. Logging in here is fine."
  },

  {
    id: "shop-preklep",
    fake: true,
    url: "http://www.swiftsh0p.ie/login",
    context: "You searched for SwiftShop online and clicked the first result, which was marked as an ad.",
    tabTitle: "SwiftShop – My account",
    page: {
      brand: "SwiftShop",
      logo: "cart",
      color: "#ea580c",
      heading: "Log in to your account",
      fields: [
        { label: "Email", value: "student@email.ie" },
        { label: "Password", value: "••••••••••" }
      ],
      button: "Log in",
      footer: "SwiftShop – shop fast and save"
    },
    explanation: "Look closely: swiftsh0p – there's a zero instead of the letter “o”. This is called typosquatting (abusing a typo). The page also has no HTTPS – the browser shows “Not secure”. Ads in search results sometimes lead to scam pages, so it's better to type the address yourself or use a bookmark."
  },

  {
    id: "kamaradi-prava",
    fake: false,
    url: "https://login.accounts.buddies.ie/verify",
    context: "You typed buddies.ie (your social network) into the browser and clicked “Log in”. The site redirected you to this page.",
    tabTitle: "Buddies – Log in",
    page: {
      brand: "Buddies",
      logo: "message",
      color: "#7c3aed",
      heading: "Log in to your account",
      fields: [
        { label: "Nickname or email", value: "student2026" },
        { label: "Password", value: "••••••••••" }
      ],
      button: "Log in",
      footer: "Buddies © 2026"
    },
    explanation: "The address is long and may look suspicious, but the main domain is buddies.ie. “login.accounts” are just subdomains created by Buddies itself. And you got here from an address you typed yourself. The length of an address doesn't matter – the main domain does."
  },

  {
    id: "vyprodej-falesny",
    fake: true,
    url: "https://www.swiftshop.ie-sale.shop/black-friday",
    context: "On social media you saw an ad: “Black Friday at SwiftShop – headphones for €9 instead of €129!” You clicked it.",
    tabTitle: "SwiftShop – BLACK FRIDAY −93 %",
    page: {
      brand: "SwiftShop – BLACK FRIDAY",
      logo: "cart",
      color: "#ea580c",
      heading: "Complete your order: Pro X headphones for €9 (−93 %)",
      notice: "Offer ends in 04:59! Only 3 left!",
      fields: [
        { label: "Name on card", value: "Jack Student" },
        { label: "Card number", value: "4111 •••• •••• 1234" },
        { label: "Expiry date", value: "12/28" },
        { label: "CVC code", value: "•••" }
      ],
      button: "Pay €9",
      footer: "Secure payment ✔ Verified shop ✔"
    },
    explanation: "The address starts with “www.swiftshop.ie”, but the real domain is ie-sale.shop – the whole “swiftshop.ie” part is just a subdomain. An unrealistic discount (−93 %), a countdown and “only a few left” are typical tricks of fake shops. Anyone can write “Verified shop ✔”. The money would disappear and the headphones would never arrive."
  },

  {
    id: "banka-prava",
    fake: false,
    url: "https://www.cloverbank.ie/login",
    context: "You opened online banking from a bookmark saved in your browser.",
    tabTitle: "CloverBank – Log in",
    page: {
      brand: "CloverBank",
      logo: "landmark",
      color: "#0f766e",
      heading: "Log in to online banking",
      fields: [
        { label: "User name", value: "student2026" },
        { label: "Password", value: "••••••••••" }
      ],
      button: "Log in",
      footer: "© CloverBank plc – All rights reserved"
    },
    explanation: "The domain is cloverbank.ie – exactly the one the bank uses. You opened the page from your own bookmark, not through a link in an email, and the page only asks for your user name and password (no card number). This is how you should always log in to your bank."
  }
];
