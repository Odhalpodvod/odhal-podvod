export const ITEMS = [
  {
    type: "email",
    short: "Email from “CloverBank”",
    prompt: "You get this email in the morning. Is it a scam?",
    content: {
      fromName: "CloverBank",
      fromAddress: "info@cloverbank.ie-account.com",
      subject: "Unusual sign-in – verify your account",
      preview: "We detected a sign-in from an unknown device. If you don't verify your account within 12 hours, it will be blocked. Verify here →"
    },
    correct: 0,
    explanation: "The sender's domain is ie-account.com, not cloverbank.ie – “cloverbank.ie” is only at the start to confuse you. Add the time pressure and the threat of blocking."
  },
  {
    type: "url",
    short: "School mail",
    prompt: "You want to check your school mail and you typed the address yourself. Is it fine?",
    content: { url: "https://mail.school-example.ie/login" },
    correct: 1,
    explanation: "The main domain is school-example.ie – your school. “mail” is just a subdomain, and you typed the address yourself."
  },
  {
    type: "sms",
    short: "“Dad” from a new number",
    prompt: "You get a text from an unknown number. Is it a scam?",
    content: {
      sender: "+353 87 555 0190",
      text: "Hi, it's Dad 🙂 My phone broke, this is my new number. I need you to send €120 quickly, I'll pay you back tonight. Just don't call me, I'm in a meeting."
    },
    correct: 0,
    explanation: "A new number + a request for money + “don't call me” = the “Hi Mum/Dad” scam. Always call the old number you know."
  },
  {
    type: "password",
    short: "Stronger password",
    prompt: "Which password is stronger?",
    content: { a: "Liverpool2010", b: "three-green-chairs-in-kitchen" },
    answers: ["Password A", "Password B"],
    correct: 1,
    time: 25,
    explanation: "A favourite club + a year is easy to guess. A long phrase of five words holds out far longer."
  },
  {
    type: "situation",
    short: "Voting in a competition",
    prompt: "What will you do?",
    content: {
      icon: "message",
      text: "A friend messages you on Buddies: “Please vote for me in a competition! Just log in here 👉 buddies-voting.ie”. The page looks exactly like the Buddies login."
    },
    answers: [
      "Log in, she's my friend after all",
      "Don't log in, and contact my friend another way",
      "Log in and then change my password straight away"
    ],
    correct: 1,
    time: 25,
    explanation: "A classic voting scam – an attacker probably already controls your friend's account and is now collecting more passwords. The domain buddies-voting.ie doesn't belong to Buddies."
  },
  {
    type: "email",
    short: "Homework from the teacher",
    prompt: "You get an email from your teacher. Is it fine?",
    content: {
      fromName: "Ms Sarah Murphy",
      fromAddress: "sarah.murphy@school-example.ie",
      subject: "Homework for Monday",
      preview: "Hello, attached is the maths homework for Monday. Have a nice weekend, S. Murphy",
      attachment: "maths_homework.pdf"
    },
    correct: 1,
    explanation: "The school domain, factual content without pressure and an ordinary .pdf attachment. Everything is fine here."
  },
  {
    type: "file",
    short: "“Contract” file",
    prompt: "In Downloads there's an attachment from an email from an unknown company. Is the file safe?",
    content: { name: "contract_to_sign.docx.exe", meta: "Type: Application · 3.4 MB · email attachment from an unknown sender" },
    correct: 0,
    explanation: "The file ends in .exe – it's a program, not a document. The double extension “.docx.exe” is meant to hide that it's a program. Don't run it, delete it and report the email."
  },
  {
    type: "url",
    short: "SwiftShop basket",
    prompt: "You clicked “Complete order” in an email. Is the address fine?",
    content: { url: "https://www.swlftshop.ie/basket" },
    correct: 0,
    explanation: "Look closely: “swlftshop” – there's a lowercase “l” instead of an “i”. In many fonts they look almost the same! It's better not to open links from emails and to type the address yourself."
  },
  {
    type: "sms",
    short: "Password reset code",
    prompt: "You didn't ask to reset your password. What will you do?",
    content: {
      sender: "Buddies",
      text: "Your password reset code is 731904. If you didn't request a reset, do nothing and don't share the code with anyone."
    },
    answers: [
      "Forward the code to whoever messages me about it",
      "Don't give the code to anyone and change my password to be safe",
      "Reply to the text saying I didn't request anything"
    ],
    correct: 1,
    time: 25,
    explanation: "Someone is probably trying to get into your account. Don't give the code to anyone, change your password and turn on two-factor authentication."
  },
  {
    type: "url",
    short: "Shop with a cheap phone",
    prompt: "A friend sent you a link to a phone for €169 instead of €849. You can only pay by bank transfer in advance and the shop lists no company number. Is it fine?",
    content: { url: "https://phones-sale24.shop/nova-x" },
    correct: 0,
    time: 25,
    explanation: "An 80 % discount, payment only by advance transfer and missing company details are three warning signs at once. A typical fake shop – the money would disappear and the phone would never arrive."
  },
  {
    type: "email",
    short: "StreamPlus subscription",
    prompt: "You get an email from a streaming service. Is it a scam?",
    content: {
      fromName: "StreamPlus",
      fromAddress: "support@streamplus-billing.net",
      subject: "Payment failed – your subscription will be cancelled",
      preview: "We couldn't process your last payment. Update your payment details within 24 hours or your account will be cancelled. Update →"
    },
    correct: 0,
    explanation: "The domain streamplus-billing.net doesn't belong to the service, there's pressure “within 24 hours” and a request for payment details through a link. Always check payments directly in the app."
  },
  {
    type: "password",
    short: "Stronger password",
    prompt: "Which password is stronger?",
    content: { a: "Qwerty123!", b: "J7#kpL2!xQ" },
    answers: ["Password A", "Password B"],
    correct: 1,
    time: 25,
    explanation: "“Qwerty123!” is a keyboard row + “123” + an exclamation mark – exactly what attackers try among the first. 10 random characters are much stronger."
  },
  {
    type: "situation",
    short: "A call “from the bank”",
    prompt: "What will you do?",
    content: {
      icon: "phone",
      text: "A “CloverBank technician” calls you: there's a suspicious payment on your account. To cancel it, you need to read him the code you're about to get by text."
    },
    answers: [
      "Read him the code so he can cancel the payment",
      "Hang up and call the bank myself on the official number",
      "Tell him only half of the code"
    ],
    correct: 1,
    time: 25,
    explanation: "A bank never asks you for text message codes or passwords. That code would actually confirm a payment for the scammer. Hang up and call the bank yourself on the number from its website or your card."
  },
  {
    type: "situation",
    short: "QR code on a machine",
    prompt: "What will you do?",
    content: {
      icon: "qr",
      text: "There's a sticker with a QR code saying “Pay quickly by card” on a ticket machine. After scanning, the page tickets-fast-payment.com opens."
    },
    answers: [
      "Pay through the link from the QR code",
      "Buy the ticket directly from the machine or in the transport company's official app",
      "Send the link to my friends so they can use it too"
    ],
    correct: 1,
    time: 25,
    explanation: "A QR code sticker that leads to an unrelated domain is typical “quishing”. Scammers use it to collect card details. Pay directly at the machine or in the official app."
  },
  {
    type: "url",
    short: "Online banking",
    prompt: "You opened online banking from your bookmark. Is the address fine?",
    content: { url: "https://ib.cloverbank.ie/login" },
    correct: 1,
    explanation: "The main domain is cloverbank.ie – the real bank. “ib” (internet banking) is just a subdomain."
  }
];
