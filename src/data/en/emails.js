export const EMAIL_SCENARIO = "You're a student. Last week you ordered wireless headphones from the online shop **SwiftShop**. Your bank account is with **CloverBank** and your school email address ends in **@school-example.ie**.";

export const EMAILS = [
  {
    id: "banka",
    phishing: true,
    time: "8:14",
    from: {
      name: "CloverBank – Security",
      address: "security@cloverbank-verify.ru",
      clue: "The address doesn't belong to the bank. A real bank writes from its own domain (@cloverbank.ie), not from “cloverbank-verify.ru”."
    },
    subject: {
      text: "⚠️ Your account will be BLOCKED!",
      clue: "A threat and capital letters in the subject. The scammer wants you to panic so you act fast and don't think."
    },
    body: [
      { text: "Dear customer,", clue: "An impersonal greeting. Your bank knows your name." },
      { text: "we have detected suspicious activity on your account. For security reasons you must verify your identity." },
      { text: "If you do not verify your details within 24 hours, your account will be permanently blocked and your funds frozen.", clue: "Time pressure and a threat. A bank never asks you to verify your details under the threat of blocking your account." },
      { type: "link", text: "https://www.cloverbank.ie/verify", url: "http://cloverbank-verify.ru/login.php", clue: "The link text looks like the bank's website, but it actually leads to a completely different domain: cloverbank-verify.ru." },
      { text: "Thank you for your cooperation,\nThe CloverBank Team" }
    ],
    summary: "Classic phishing: a fake sender, panic, time pressure and a link that leads somewhere other than it claims. Your bank will never ask you to enter your details through a link in an email – always log in yourself through the bank's app or website."
  },

  {
    id: "balik",
    phishing: true,
    time: "Yesterday",
    from: {
      name: "SwiftPost",
      address: "info@swiftpost.delivery-ie.com",
      clue: "The real domain is “delivery-ie.com”, not swiftpost.ie. The word “swiftpost” is only at the start to make the address look trustworthy."
    },
    subject: { text: "Your parcel is waiting for delivery" },
    body: [
      { text: "Hello," },
      { text: "We were unable to deliver your parcel due to unpaid postage." },
      { text: "To have it delivered, please pay a fee of €1.99.", clue: "A small amount is meant to look harmless. The scammers don't care about €1.99 – they want your card number." },
      { type: "link", text: "Pay €1.99", url: "https://swiftpost-payment.xyz/card", clue: "The link leads to a strange .xyz domain, not to the courier's website." },
      { text: "If the fee is not paid within 48 hours, the parcel will be returned to the sender.", clue: "Time pressure again – you're not supposed to have time to check it." },
      { text: "Your SwiftPost team" }
    ],
    summary: "A very common scam, because lots of people really are expecting a parcel. Always check the status of a delivery directly on the courier's website or app using the tracking number – never through a link in an email or text message."
  },

  {
    id: "objednavka",
    phishing: false,
    time: "Yesterday",
    from: { name: "SwiftShop", address: "orders@swiftshop.ie" },
    subject: { text: "Order confirmation no. 458712" },
    body: [
      { text: "Hello {jmeno}," },
      { text: "thank you for your order. Your wireless headphones will arrive within 2–3 working days." },
      { text: "You can check the status of your order at any time in your account:" },
      { type: "link", text: "https://www.swiftshop.ie/my-orders", url: "https://www.swiftshop.ie/my-orders" },
      { text: "Thank you for shopping with us.\nThe SwiftShop Team" }
    ],
    summary: "This email is fine: the sender uses the official domain, greets you by name, matches your real order, doesn't ask you for anything and the link goes where it says. (Even so, the safest option is to open the shop's website yourself.)"
  },

  {
    id: "rozvrh",
    phishing: false,
    time: "Mon",
    from: { name: "Ms Sarah Murphy", address: "sarah.murphy@school-example.ie" },
    subject: { text: "Timetable change for next week" },
    body: [
      { text: "Hello everyone," },
      { text: "attached is the updated timetable for next week. The 3rd maths lesson on Tuesday is cancelled and will be replaced by a lesson in the 6th period on Thursday." },
      { text: "The change is also in the school information system." },
      { text: "Have a nice day,\nSarah Murphy" }
    ],
    attachment: { name: "timetable_week_49.pdf" },
    summary: "A safe email: the school domain, factual content without pressure, the attachment is an ordinary PDF and you can check the information in the school system too."
  },

  {
    id: "reditel",
    phishing: true,
    time: "Mon",
    from: {
      name: "Mr John O'Brien – Principal",
      address: "principal.obrien.school@gmail.com",
      clue: "The principal would write from the school address (@school-example.ie), not from a private Gmail account. Anyone can create a Gmail account with any name."
    },
    subject: { text: "Quick favour" },
    body: [
      { text: "Hi {jmeno}," },
      { text: "I'm in a meeting right now and can't make calls, but I need your help quickly.", clue: "An excuse for why he can't call – so you can't check it by phone." },
      { text: "Please buy 4 Google Play gift cards for €50 each and send me photos of the codes. I'll pay you back tomorrow.", clue: "Gift cards are a favourite way for scammers to get money that can't be traced. No principal will ever ask you to do this." },
      { text: "It's a surprise for the staff, so please don't tell anyone.", clue: "A request for secrecy – the scammer doesn't want you to talk to anyone and check." },
      { text: "Thanks a lot,\nJ. O'Brien" }
    ],
    summary: "A “fake boss” scam. The attacker pretends to be someone with authority and pushes for speed and secrecy. Always check a request like this another way – in person or by calling a number you know."
  },

  {
    id: "faktura",
    phishing: true,
    time: "28 Nov",
    from: {
      name: "Accounts Department",
      address: "billing@accounting-services.biz",
      clue: "An unknown sender you have nothing to do with – you never ordered anything from them."
    },
    subject: {
      text: "Invoice no. 2026-1145 – UNPAID",
      clue: "An invoice for something you didn't order, and a threatening “UNPAID” in capital letters."
    },
    body: [
      { text: "Hello," },
      { text: "please find attached the invoice for services provided, which is already 14 days overdue." },
      { text: "To view the invoice, open the attached file.", clue: "The whole email is designed to make you open the attachment." },
      { text: "If it remains unpaid, we will pass the debt on to a collection agency.", clue: "A threat meant to make you afraid." },
      { text: "Kind regards\nAccounts Department" }
    ],
    attachment: {
      name: "invoice_2026-1145.pdf.exe",
      clue: "A double extension! The file pretends to be a PDF, but it ends in .exe – it's a program that could infect your computer when you run it."
    },
    summary: "A scam with an infected attachment. Never open unexpected attachments, especially .exe or .zip files or files with a double extension. If you're not sure, ask the sender another way."
  }
];
