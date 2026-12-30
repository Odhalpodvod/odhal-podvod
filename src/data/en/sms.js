export const SMS_SCENARIOS = [
  {
    id: "balik",
    contact: "+1 202 555 0143",
    contactInfo: "Unknown foreign number",
    avatar: "help",
    context: "You're waiting for a parcel with headphones from SwiftShop. You get this text message.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "SwiftPost: Your parcel cannot be delivered due to unpaid postage (€1.99). Pay within 24 hours or it will be returned to the sender:",
            link: "swiftpost-ie.top/payment"
          }
        ],
        choices: [
          { text: "Click the link and pay – it's only €1.99", action: "You open the link and enter your card details…", next: "endPay" },
          { text: "Open the official SwiftPost app and check the parcel there", action: "You check the parcel in the courier's app…", next: "endCheck" },
          { text: "Delete the message and report it as spam", action: "Message deleted and reported", next: "endDelete" }
        ]
      },
      endPay: {
        end: true, verdict: "bad", points: 0,
        chatNote: "The scammer now has your card details",
        title: "You fell for it!",
        text: "You would have entered your card number on a fake page. The scammers don't care about €1.99 – with your card details they'll then pay for much more. Notice: the message came from a foreign number (+1) and the link leads to swiftpost-ie.top, not to swiftpost.ie."
      },
      endCheck: {
        end: true, verdict: "good", points: 2,
        chatNote: "There's no fee in the app – it was a scam",
        title: "Excellent!",
        text: "Checking the information another, safe way is the best reaction. In the official app you'll see there is no fee at all. The foreign number, the hurry and the strange domain gave the scam away."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Scam exposed",
        title: "Correct!",
        text: "A foreign number, a small amount, time pressure and a link to an unrelated domain = a typical scam. By reporting spam you help your mobile operator block these messages for others too."
      }
    }
  },

  {
    id: "doruceni",
    contact: "SwiftPost",
    contactInfo: "Message sender",
    avatar: "package",
    context: "Yesterday you got an email from SwiftShop saying your headphones are on their way. This morning you get this text.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "SwiftPost: Parcel no. SP48213 from SwiftShop will be delivered today between 10:00 and 14:00. Track your parcel:",
            link: "www.swiftpost.ie/tracking/SP48213"
          }
        ],
        choices: [
          { text: "It's fine – I'll wait for the courier", action: "You wait for the courier…", next: "endWait" },
          { text: "Click the link and see where the parcel is", action: "You open the parcel tracking…", next: "endTrack" },
          { text: "It's a scam, I'll delete it", action: "Message deleted", next: "endDelete" }
        ]
      },
      endWait: {
        end: true, verdict: "good", points: 2,
        chatNote: "The courier arrived – your headphones are here!",
        title: "Correct, the message was genuine!",
        text: "The message matches your real order, doesn't ask you for anything (no payment or details) and the link leads to the genuine domain swiftpost.ie. Careful: the sender name of a text message can be faked – so the content and the domain are what count."
      },
      endTrack: {
        end: true, verdict: "good", points: 2,
        chatNote: "The parcel is on its way to you",
        title: "All fine!",
        text: "The link leads to the genuine domain swiftpost.ie and the page doesn't ask you for anything. An even safer habit, though, is to open tracking directly in the courier's app – then you don't have to work out whether a link is genuine."
      },
      endDelete: {
        end: true, verdict: "ok", points: 1,
        chatNote: "This message was genuine",
        title: "Unnecessary caution",
        text: "This text was genuine: the parcel number matches your order, there's nothing to pay and the domain is swiftpost.ie. Deleting it didn't hurt, but it's good to recognise a message you can trust too."
      }
    }
  },

  {
    id: "mama",
    contact: "+353 87 123 4567",
    contactInfo: "Number not saved",
    avatar: "help",
    context: "Your mum is saved in your phone as “Mum”. But now an unknown number is texting you.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "them", text: "Hi, it's me, Mum 🙂 My phone broke, this is my new number. Save it." }
        ],
        choices: [
          { text: "Reply: “Hi Mum, sure! What happened?”", reply: "Hi Mum, sure, I'll save it 🙂 What happened?", next: "money" },
          { text: "Call Mum on her old number", action: "Calling “Mum”…", next: "endCallEarly" },
          { text: "Don't reply", action: "You ignore the message", next: "endIgnore" }
        ]
      },
      money: {
        messages: [
          { from: "them", text: "It fell in the water 😩 Listen, I need help quickly. I have to pay a bill today but my banking app doesn't work on the new phone yet." },
          { from: "them", text: "Can you send €480 to this account? IE00 0000 1234 5678 90. I'll pay you back tonight, I promise ❤️" }
        ],
        choices: [
          { text: "Send the money, it's Mum after all", action: "Sending €480…", next: "endPaid" },
          { text: "Ask something only Mum would know", reply: "What's our dog's name? 🐶", next: "dodge" },
          { text: "Call Mum on her old number", action: "Calling “Mum”…", next: "endCall" }
        ]
      },
      dodge: {
        messages: [
          { from: "them", text: "I really don't have time for nonsense right now 😤 Please just send it now or I'll be in big trouble!" }
        ],
        choices: [
          { text: "OK, I'll send it", action: "Sending €480…", next: "endPaid" },
          { text: "That's weird. I'll call Mum on her old number", action: "Calling “Mum”…", next: "endCallSmart" }
        ]
      },
      endPaid: {
        end: true, verdict: "bad", points: 0,
        chatNote: "The money is gone",
        title: "You fell for it!",
        text: "This is the “Hi Mum” scam: a new number, an excuse for why she can't pay herself, hurry and a request for money. Your mum knew nothing about it. Money sent to a scammer usually never comes back."
      },
      endCallEarly: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mum: “What new number? I still have my old one!”",
        title: "Excellent!",
        text: "Mum answered on her old number and knows nothing about a new one. Checking through a familiar contact is the best defence – and you can warn Mum straight away that someone is texting in her name."
      },
      endCall: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mum: “I didn't text you!”",
        title: "Correct!",
        text: "Mum knows nothing about it – it was a scammer. Whenever someone wants money from a “new number”, always call their old number or ask in person."
      },
      endCallSmart: {
        end: true, verdict: "good", points: 2,
        chatNote: "Mum: “I didn't text you!”",
        title: "Excellent!",
        text: "The check question was a great idea. The scammer couldn't answer it and started pushing – that's a clear signal. Mum confirmed on the phone that she hadn't texted you."
      },
      endIgnore: {
        end: true, verdict: "ok", points: 1,
        chatNote: "The conversation ended",
        title: "Nothing happened",
        text: "You didn't fall for it, but it's even better to call Mum on her old number. You check the story and warn her that someone is misusing her name – the scammer may be texting other family members too."
      }
    }
  },

  {
    id: "vyhra",
    contact: "INFO-PRIZE",
    contactInfo: "Message sender",
    avatar: "gift",
    context: "You haven't entered any competition recently.",
    start: "start",
    nodes: {
      start: {
        messages: [
          {
            from: "them",
            text: "🎉 CONGRATULATIONS! Your number was drawn in our Christmas competition and wins a phone worth €1,200! Claim your prize within 2 hours:",
            link: "prize-gift.win/claim"
          },
          { from: "them", text: "Just pay the €2.49 postage 📦" }
        ],
        choices: [
          { text: "Click and claim the prize", action: "You open the link and enter your card details…", next: "endClick" },
          { text: "Reply “STOP” so they stop texting", reply: "STOP", next: "endStop" },
          { text: "Delete it and report it as spam", action: "Message deleted and reported", next: "endDelete" }
        ]
      },
      endClick: {
        end: true, verdict: "bad", points: 0,
        chatNote: "Instead of a phone, money started disappearing from your account",
        title: "You fell for it!",
        text: "You didn't enter any competition, so you can't win anything. The page wanted your card details for the “postage” – and then they can take money from you, for example for a hidden subscription."
      },
      endStop: {
        end: true, verdict: "ok", points: 1,
        chatNote: "An hour later, 3 more “prizes” arrived…",
        title: "Acceptable",
        text: "Better than clicking, but by replying you confirm to the scammers that your number is active and someone reads it. Then more scam messages can follow. It's better not to reply to scam texts at all."
      },
      endDelete: {
        end: true, verdict: "good", points: 2,
        chatNote: "Scam exposed",
        title: "Correct!",
        text: "A prize in a competition you never entered + a time limit + paying “postage” through a link = a clear scam. Deleting and reporting it is the best reaction."
      }
    }
  },

  {
    id: "kod",
    contact: "Tom",
    contactInfo: "Friend from class",
    avatar: "user",
    context: "You're not logging in anywhere right now. Suddenly you get a text with a code, and right after it a message from your friend Tom.",
    start: "start",
    nodes: {
      start: {
        messages: [
          { from: "notification", text: "Text from Buddies: Your verification code is 482913. Do not share this code with anyone. Didn't request it? Ignore this message." },
          { from: "them", text: "Hey 👋 sorry, I accidentally typed your number instead of mine when logging in 🙈 Did you get a code? Can you send it to me please?" }
        ],
        choices: [
          { text: "Send him the code, he's a friend", reply: "Sure, it's 482913 👍", next: "endSent" },
          { text: "Ask what he needs it for", reply: "What do you need it for? 🤔", next: "push" },
          { text: "Don't send the code, call Tom and change my password", action: "Calling Tom…", next: "endGood" }
        ]
      },
      push: {
        messages: [
          { from: "them", text: "Well, so I can log in 😅 Send it quickly please, it expires in a minute!" }
        ],
        choices: [
          { text: "OK, I'll send it", reply: "Ok, 482913", next: "endSent" },
          { text: "I won't. I'll call him and change my password", action: "Calling Tom…", next: "endGood" }
        ]
      },
      endSent: {
        end: true, verdict: "bad", points: 0,
        chatNote: "You've been logged out of your Buddies account",
        title: "Your account is gone!",
        text: "The code wasn't for Tom – it was for logging in to YOUR account. An attacker probably already controls Tom's account and uses it to steal more accounts. Now they'll change your password and start messaging your friends – and the whole thing repeats."
      },
      endGood: {
        end: true, verdict: "good", points: 2,
        chatNote: "Tom: “What? I didn't text you… someone must have stolen my account!”",
        title: "Excellent!",
        text: "Never send a verification code to anyone – not to a friend, not to “support”. You got it because someone was trying to log in to your account. You helped Tom find out his account was stolen, and you changed your own password just to be safe."
      }
    }
  }
];
