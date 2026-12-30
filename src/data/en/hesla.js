export const PHRASE_EXAMPLE = "blue-elephant-dancing-on-roof";

export const SAMPLES = ["password123", "Jack2008!", "P@ssw0rd", "cat dog tree car", "blue-elephant-dancing-on-roof"];

export const CHALLENGES = [
  {
    id: "rok",
    level: 1,
    title: "Warm-up",
    text: "Create a password that would take at least 1 year to crack.",
    points: 1
  },
  {
    id: "pevnost",
    level: 2,
    title: "Fortress",
    text: "A password that holds out for at least 1,000 years and has at least 3 types of characters (lowercase, uppercase, digits, symbols).",
    points: 2
  },
  {
    id: "fraze",
    level: 3,
    title: "Passphrase",
    text: "At least 4 words separated by spaces, hyphens or dots, at least 20 characters in total and resistant for at least 1 million years.",
    points: 2
  }
];

export const PAIRS = [
  {
    a: "kitten123",
    b: "kitten-rides-a-bike",
    stronger: "b",
    explanation: "Both start with the same word, but the four-word phrase is much longer. “123” at the end is exactly what an attacker tries first."
  },
  {
    a: "yellow.mug.floats",
    b: "P@ssw0rd!",
    stronger: "a",
    explanation: "“P@ssw0rd!” is just the word password with a few letters swapped. Attackers' programs know these swaps and try them automatically. Three ordinary words with dots are long and unpredictable."
  },
  {
    a: "Jack2009",
    b: "vK9#qL2m",
    stronger: "b",
    explanation: "A name + year of birth is one of the first things an attacker tries – they can often find it on your Instagram. 8 random characters are much stronger."
  },
  {
    a: "qwertyuiop",
    b: "s7Rk!p",
    stronger: "b",
    explanation: "“qwertyuiop” is just the top row of the keyboard. It looks long, but it's in every password dictionary. Even a short random password is stronger – although it could still be longer!"
  },
  {
    a: "myfavouritepizza",
    b: "Liverpool1892",
    stronger: "a",
    explanation: "A favourite club and the year it was founded are easy to guess. A long phrase of ordinary words holds out far longer."
  }
];

export const MYTHS = [
  {
    statement: "If I have one really strong password, I can use it everywhere.",
    truth: false,
    explanation: "Myth. When one service leaks (and that happens often), attackers try the same email and password on every other service. Every account should have a different password."
  },
  {
    statement: "A password made of several ordinary words can be stronger than a short password full of special characters.",
    truth: true,
    explanation: "Fact. Length matters most. A phrase like “blue-elephant-dancing-on-roof” is long, easy to remember and an attacker won't simply guess it."
  },
  {
    statement: "“Jack2008!” is a safe password because it has a capital letter, a number and a special character.",
    truth: false,
    explanation: "Myth. A name + year + an exclamation mark at the end is exactly the pattern attackers try first. Meeting the rules doesn't mean having a strong password."
  },
  {
    statement: "Two-factor authentication (a code on your phone) protects your account even if an attacker knows your password.",
    truth: true,
    explanation: "Fact – without your phone the attacker can't finish logging in. But be careful: never read that code out to anyone, not even to “support” who calls you."
  },
  {
    statement: "A password manager is a good way to have a different strong password everywhere.",
    truth: true,
    explanation: "Fact. A password manager generates and remembers strong passwords for you – you only need to remember one master password. That's much safer than one password everywhere."
  }
];
