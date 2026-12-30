export const CALL_SCENARIOS = [
  {
    id: "bankar",
    kind: "call",
    context: "It's Thursday afternoon. A number appears on your screen that looks like your bank's customer line.",
    caller: { name: "CloverBank", number: "+353 1800 100 200" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Good afternoon, this is Martin Walsh from the CloverBank security department.",
          "We've detected a suspicious payment of €486 from your account to another country. Did you make it?"
        ],
        choices: [
          { text: "“No, that wasn't me!”", reply: "No, that wasn't me!", next: "code" },
          { text: "Hang up and call the bank myself on the number on the back of my card", action: "You hang up and call the number on the back of your card…", next: "endCallback" }
        ]
      },
      code: {
        lines: [
          "All right, we'll block the payment straight away. To confirm I'm speaking to you, you'll now get a text with a code. Please read it out to me."
        ],
        choices: [
          { text: "Read out the code from the text", reply: "The code is 739 204.", next: "endCode" },
          { text: "“Why would the bank need my code?”", reply: "I won't give you the code. Why would the bank need it?", next: "pressure" },
          { text: "Hang up and call the bank myself", action: "You hang up and call the bank's official line…", next: "endCallback" }
        ]
      },
      pressure: {
        lines: [
          "We don't have time, money is leaving your account right now! If you don't read out the code immediately, the bank won't be liable for the loss."
        ],
        choices: [
          { text: "OK, I'll read it out", reply: "OK… it's 739 204.", next: "endCode" },
          { text: "Hang up and call the official line", action: "You hang up and call the bank's official line…", next: "endCallbackSmart" }
        ]
      },
      endCode: {
        end: true, verdict: "bad", points: 0,
        chatNote: "€1,900 has just left your account",
        title: "You fell for it",
        explanation: "The code from the text was actually confirming a payment the scammer was making. The caller's number can easily be faked (so-called spoofing), so even if you see the bank's number on the screen, it may not be the bank calling. A real bank never asks you for codes, your PIN or passwords."
      },
      endCallback: {
        end: true, verdict: "good", points: 2,
        chatNote: "Bank: “We can't see any suspicious payment. Nobody from our bank called you.”",
        title: "Excellent",
        explanation: "Hanging up and calling the bank yourself on a number you know (from the back of your card or the bank's website) is the best defence. The number on the screen can be faked, but your own call to the official line can't."
      },
      endCallbackSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Bank: “Nobody from our bank called you. Good thing you didn't give them the code.”",
        title: "Correct",
        explanation: "Asking why the bank would need your code was spot on – the scammer had no answer and started pushing. Hurry and scare tactics (“money is leaving your account!”) are typical signs of a scam call."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Call declined",
        title: "Nothing happened",
        explanation: "Declining the call is safe. But if you're not sure whether the bank needs something, call it yourself on the number on the back of your card – that way you find out the truth without any risk."
      }
    }
  },

  {
    id: "parkovani",
    kind: "qr",
    context: "You're parking in the city centre with your parents and want to pay for parking. There's a sticker with a QR code on the machine.",
    scene: {
      place: "Parking machine – zone B",
      sticker: "Pay quickly without coins – scan the QR code",
      look: "On closer inspection: the sticker is stuck over the original QR code and one corner is peeling off."
    },
    url: "https://parking-city-payment.com/zone-b",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Open the link and pay by card", action: "You open the page and enter your card details…", next: "endPay" },
          { text: "Pay in the city's official app or directly at the machine", action: "You pay in the official app…", next: "endOfficial" },
          { text: "Don't pay at all, I'll risk it today", action: "You walk away without paying…", next: "endSkip" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "3 unknown payments appeared on your card",
        title: "You fell for it",
        explanation: "Scammers stick their own QR codes over the real ones (so-called quishing). The page looked like a parking payment, but your card details went to the scammers. The domain parking-city-payment.com, which doesn't belong to the city, and the sticker over the original code gave it away."
      },
      endOfficial: {
        end: true, verdict: "good", points: 2,
        chatNote: "Parking paid through the official app",
        title: "Correct",
        explanation: "For payments it's safest to use the official app or the machine itself. If a QR code is a sticker, stuck over something or leads to a strange domain, don't use it. And feel free to let the car park operator know."
      },
      endSkip: {
        end: true, verdict: "ok", points: 1,
        chatNote: "There's a parking ticket under the wiper",
        title: "You avoided the scam, but…",
        explanation: "You didn't give the scammers anything, but parking has to be paid for. The right solution is to pay another, safe way – in the official app or directly at the machine."
      }
    }
  },

  {
    id: "podpora",
    kind: "call",
    context: "In the evening an unknown foreign number calls you. The caller speaks English with a strong foreign accent.",
    caller: { name: "Unknown number", number: "+1 202 555 0178" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Good evening, this is technical support for your operating system.",
          "Your computer is sending us error reports – it's infected with a virus that steals passwords. I'll help you remove it for free."
        ],
        choices: [
          { text: "“What do I need to do?”", reply: "What do I need to do?", next: "install" },
          { text: "“The system's maker doesn't call people.” And hang up.", reply: "The company that makes my system doesn't call people. Goodbye.", next: "endHangup" }
        ]
      },
      install: {
        lines: [
          "Please open your browser and download the remote assistance program. Then read me the number that appears and I'll connect."
        ],
        choices: [
          { text: "Download the program and read out the number", reply: "OK, the number is 482 113 907.", next: "bank" },
          { text: "Refuse and hang up", reply: "I'm not doing that. Goodbye.", next: "endHangupLate" }
        ]
      },
      bank: {
        lines: [
          "Excellent, I'm connected. I can see the virus has also reached your online banking. Please log in to your bank so I can check your money is safe."
        ],
        choices: [
          { text: "Log in to online banking", action: "You log in to online banking while the technician watches the screen…", next: "endBank" },
          { text: "Disconnect the computer from the internet straight away and hang up", action: "You pull out the cable, turn off Wi-Fi and hang up…", next: "endDisconnect" }
        ]
      },
      endBank: {
        end: true, verdict: "bad", points: 0,
        chatNote: "All the money has left your account",
        title: "You fell for it",
        explanation: "Through the remote assistance program the scammer could see your whole screen and control your computer. When you logged in to your bank, they transferred the money. Operating system makers, antivirus companies and banks never call anyone about viruses themselves."
      },
      endDisconnect: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Computer disconnected – the scammer lost access",
        title: "At the last moment",
        explanation: "Disconnecting from the internet was right – the scammer lost access. But the remote access program is still on the computer: uninstall it, change your passwords from another device and have the computer checked. It's best to end a call like this right at the start."
      },
      endHangup: {
        end: true, verdict: "good", points: 2,
        chatNote: "Call ended",
        title: "Excellent",
        explanation: "Exactly. The maker of your system or antivirus will never call you to say you have a virus – they have no way of knowing. Every call like this is a scam."
      },
      endHangupLate: {
        end: true, verdict: "good", points: 2,
        chatNote: "Call ended",
        title: "Correct",
        explanation: "A request to install a remote assistance program is a clear sign of a scam. Never let anyone who called you connect to your computer."
      },
      endDecline: {
        end: true, verdict: "good", points: 2,
        chatNote: "Call declined",
        title: "Correct",
        explanation: "An unknown foreign number in the evening? Declining is fine. If it were something important, the caller would leave a message or get in touch another way."
      }
    }
  },

  {
    id: "menu",
    kind: "qr",
    context: "You're sitting with friends at The Linden Tree restaurant. On the table there's a stand with the restaurant's logo and a QR code for the menu.",
    scene: {
      place: "The Linden Tree restaurant – table 7",
      sticker: "Our menu – scan the QR code",
      look: "The QR code is printed directly on the stand with the restaurant's logo, nothing is stuck over it."
    },
    url: "https://menu.lindentree-restaurant.ie/table-7",
    start: "start",
    nodes: {
      start: {
        lines: [],
        choices: [
          { text: "Open the menu", action: "You open the menu…", next: "endOpen" },
          { text: "Ask the staff for a paper menu", action: "You call the waiter…", next: "endPaper" }
        ]
      },
      endOpen: {
        end: true, verdict: "good", points: 2,
        chatNote: "The menu opened – it doesn't ask you for anything",
        title: "Correct",
        explanation: "The QR code is printed directly on the restaurant's stand, nothing is stuck over it and the domain lindentree-restaurant.ie matches the restaurant's name. The menu doesn't ask for any details. Everything is fine here."
      },
      endPaper: {
        end: true, verdict: "ok", points: 1,
        chatNote: "The waiter brought a paper menu",
        title: "Fine, but it wasn't necessary",
        explanation: "Being careful doesn't hurt, but this QR code was genuine – printed on the stand with the logo and leading to the restaurant's domain. Watch out mainly for stickers stuck over other codes and for pages that want a payment or a login."
      }
    }
  },

  {
    id: "tata",
    kind: "call",
    context: "An unknown number is calling you. The voice on the phone sounds exactly like your dad, only very upset.",
    caller: { name: "Unknown number", number: "+353 86 552 9140" },
    decline: "endDecline",
    start: "start",
    nodes: {
      start: {
        lines: [
          "Hi, it's me, Dad. I'm calling from someone else's phone, mine broke.",
          "I've had a car accident and I need to pay €800 right now or they won't let me go. Please send it to the account I'll give you. And don't tell Mum, I don't want her to worry."
        ],
        choices: [
          { text: "Send the money, it sounds exactly like Dad", action: "Sending €800…", next: "endPay" },
          { text: "“What was the name of our first dog?”", reply: "Wait, what was the name of our first dog?", next: "dodge" },
          { text: "Hang up and call Dad on his saved number", action: "You hang up and call “Dad”…", next: "endCall" }
        ]
      },
      dodge: {
        lines: [
          "There's really no time for this! Please, send the money, it's really important!"
        ],
        choices: [
          { text: "OK, I'll send it", action: "Sending €800…", next: "endPay" },
          { text: "Hang up and call Dad on his number", action: "You hang up and call “Dad”…", next: "endCallSmart" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Dad: “What accident? I'm at work.”",
        title: "You fell for it",
        explanation: "Today scammers can use artificial intelligence to imitate a voice from just a few seconds of recording – for example from a video on social media. A new number, an accident, hurry and “don't tell Mum” are exactly the signals you can't trust, even when the voice sounds familiar."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Dad: “Nothing happened to me, I'm at work. Good thing you called.”",
        title: "Excellent",
        explanation: "Calling back on the number you have saved is the surest way to check. A voice can be imitated, but your own call to Dad's number can't."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Dad: “Nothing happened to me, I'm at work.”",
        title: "Correct",
        explanation: "The check question was a great idea – the scammer couldn't answer it and started pushing. Your family can also agree on a secret “password” for situations like this."
      },
      endDecline: {
        end: true, verdict: "ok", points: 1,
        chatNote: "Call declined",
        title: "Nothing happened",
        explanation: "Declining an unknown number is safe. If someone who claims to be your dad contacts you afterwards, always check by calling his saved number."
      }
    }
  }
];
