export const FILE_SCENARIOS = [
  {
    id: "scareware",
    context: "You're watching a series on an unknown free website. Suddenly this window pops up over the whole screen and starts beeping.",
    window: {
      type: "popup",
      title: "System Protection",
      heading: "YOUR COMPUTER IS INFECTED!",
      text: "5 viruses have been found. Your passwords, photos and banking details are at risk. Call technical support immediately on +353 1800 123 456. Do not turn off your computer!",
      buttons: [
        { label: "Call support", choice: 0 },
        { label: "Start cleaning", choice: 1 }
      ]
    },
    details: [
      ["Who showed the window", "A web page in the browser – not your antivirus or the system"],
      ["Page address", "https://system-protection-alert.top"],
      ["What happens after clicking “Start cleaning”", "The file cleaner_pro.exe is downloaded"]
    ],
    choices: [
      {
        text: "Call the technical support number",
        verdict: "bad", points: 0,
        title: "You fell for it",
        explanation: "There's a scammer on the other end. They'll persuade you to install a “remote assistance” program and then take control of your computer, or ask you to pay for a fake clean-up. Real support never contacts you through a pop-up window."
      },
      {
        text: "Click “Start cleaning”",
        verdict: "bad", points: 0,
        title: "You fell for it",
        explanation: "The button downloads a “cleaning program” that is itself a virus. This is so-called scareware – scare tactics meant to make you download or pay for something."
      },
      {
        text: "Close the tab (or the whole browser) and don't download anything",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "A web page can't find out whether your computer has viruses – it's just scare tactics. Closing the tab is enough. If it won't close, quit the whole browser (Ctrl+Shift+Esc → Task Manager). If you're worried, run a scan in your own antivirus."
      }
    ]
  },

  {
    id: "faktura",
    context: "This morning you opened an email from an unknown “accounting firm” and downloaded the attachment. Now you can see it in your Downloads folder.",
    window: {
      type: "explorer",
      title: "Downloads",
      files: [
        { name: "timetable_week_49.pdf", type: "PDF Document", size: "180 KB" },
        { name: "invoice_2026_11.pdf", type: "Application", size: "2.1 MB", highlight: true, app: true },
        { name: "trip_photos.zip", type: "Compressed folder", size: "48 MB" }
      ]
    },
    details: [
      ["Real file name", "invoice_2026_11.pdf.exe"],
      ["File type", "Application (.exe) – a program, not a document"],
      ["Where the file came from", "An email attachment from an unknown sender"]
    ],
    choices: [
      {
        text: "Open it – it's a PDF after all",
        verdict: "bad", points: 0,
        title: "You fell for it",
        explanation: "By default Windows hides file extensions, so you only see “invoice_2026_11.pdf”. In reality the file ends in .exe – it's a program. Once run, it could encrypt your files and demand a ransom (ransomware)."
      },
      {
        text: "Leave it in the folder and do nothing with it",
        verdict: "ok", points: 1,
        title: "Acceptable",
        explanation: "As long as you don't run the file, it won't do anything. But someone else could open it by mistake, or you could yourself in a week. It's better to delete it and report the email as phishing."
      },
      {
        text: "Delete it and report the email as a scam",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "The Type column says “Application”, not “PDF Document” – that shows it's a program. Tip: turn on file name extensions in File Explorer (View → Show → File name extensions) and you'll spot tricks like this immediately."
      }
    ]
  },

  {
    id: "fake-update",
    context: "You want to play a video on a free movie website. Instead, this message appears.",
    window: {
      type: "site",
      title: "Free-movies-online",
      url: "https://free-movies-online.net/play",
      heading: "Your video player is out of date",
      text: "To play this video you must install the latest version of the player. The update only takes 30 seconds.",
      buttons: [{ label: "Download update", choice: 0 }]
    },
    details: [
      ["File being downloaded", "VideoPlayer_Update.exe"],
      ["Downloaded from", "https://video-codec-update.xyz"],
      ["Publisher", "Unknown publisher (the file is not signed)"]
    ],
    choices: [
      {
        text: "Download and install the update",
        verdict: "bad", points: 0,
        title: "You fell for it",
        explanation: "Modern browsers play video by themselves – you don't need to download any player. An “update” from an unknown website is one of the most common ways malware gets onto a computer."
      },
      {
        text: "Download it, but install it this evening",
        verdict: "bad", points: 0,
        title: "Still a risk",
        explanation: "The problem isn't when you install it, but the file itself. It comes from an unknown domain and an unknown publisher – never install it."
      },
      {
        text: "Close the page – I only install updates through the system settings or the app store",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "Real updates come through the system settings, the app store or directly from the program you use. Never through a pop-up on a website."
      }
    ]
  },

  {
    id: "system-update",
    context: "You opened your computer's Settings yourself, because yesterday the system said an update was waiting.",
    window: {
      type: "settings",
      title: "Settings – System update",
      heading: "A security update is available",
      text: "Cumulative security update (December 2026). Fixes 14 security vulnerabilities. You will need to restart your computer after installation.",
      buttons: [{ label: "Install", choice: 0 }]
    },
    details: [
      ["Where the message appeared", "In the system Settings, which you opened yourself"],
      ["Publisher", "The maker of the operating system (verified signature)"],
      ["Size", "640 MB"]
    ],
    choices: [
      {
        text: "Install the update",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "This is a real update – it appeared in the Settings you opened yourself and comes from a verified publisher. Security updates fix holes that attackers use to get into computers, so install them as soon as possible."
      },
      {
        text: "Postpone it indefinitely, restarting slows me down",
        verdict: "ok", points: 1,
        title: "Acceptable, but risky",
        explanation: "The update was genuine. Until you install it, your computer still has known security holes that attackers are actively exploiting. Postponing it for a few hours is fine, postponing it for weeks is not."
      },
      {
        text: "It's a scam – I'd rather turn updates off completely",
        verdict: "bad", points: 0,
        title: "This was a genuine update",
        explanation: "Turning off updates is one of the worst things you can do for your security. The difference is where the message appears: in the system Settings it's fine, in a pop-up on a website it's not."
      }
    ]
  },

  {
    id: "crack",
    context: "In a game chat, an unknown player sent you a link to the premium version of a game for free.",
    window: {
      type: "chat",
      title: "Game chat – #general",
      author: "ProGamer_2009",
      text: "BlockCraft Premium totally FREE!! Download it here, works 100 %. Just turn off your antivirus before running it, otherwise it won't install.",
      file: { name: "blockcraft_premium_free.zip", size: "12 MB" },
      buttons: [{ label: "Download", choice: 0 }]
    },
    details: [
      ["Archive contents", "launcher.exe, readme.txt"],
      ["What readme.txt says", "“Turn off your antivirus and real-time protection before running.”"],
      ["Sender", "An account created 2 days ago that sent the same message to 15 channels"]
    ],
    choices: [
      {
        text: "Download it and turn off the antivirus for a moment",
        verdict: "bad", points: 0,
        title: "You fell for it",
        explanation: "A request to turn off your antivirus is the biggest warning sign – the program knows the antivirus would stop it. “Cracks” and free games often contain programs that steal passwords, game accounts or saved payment cards."
      },
      {
        text: "Download it, but leave the antivirus on",
        verdict: "bad", points: 0,
        title: "Still a big risk",
        explanation: "An antivirus doesn't catch everything, especially new viruses. Don't download a file at all from an unknown account that sends the same message to dozens of channels."
      },
      {
        text: "Don't download it and report the message to the moderators",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "Only download paid games from official stores. An unknown account, “free” and “turn off your antivirus” is a classic way of spreading malware. By reporting it you protect other players too."
      }
    ]
  },

  {
    id: "school-pdf",
    context: "In the school system you clicked “Download assignment” for a maths homework yourself. The file was saved to Downloads.",
    window: {
      type: "explorer",
      title: "Downloads",
      files: [
        { name: "maths_homework.pdf", type: "PDF Document", size: "240 KB", highlight: true },
        { name: "timetable_week_49.pdf", type: "PDF Document", size: "180 KB" }
      ]
    },
    details: [
      ["Real file name", "maths_homework.pdf"],
      ["File type", "PDF Document"],
      ["Where the file came from", "https://school-example.ie – you downloaded it yourself"]
    ],
    choices: [
      {
        text: "Open it",
        verdict: "good", points: 2,
        title: "Correct",
        explanation: "You downloaded the file yourself from the school system, the type really is “PDF Document” and the extension matches. A file like this is fine."
      },
      {
        text: "Delete it – attachments are always dangerous",
        verdict: "ok", points: 1,
        title: "Unnecessary caution",
        explanation: "Not every file is dangerous. What matters is where it came from and what its real type is. Everything was fine here – and now you don't have your homework."
      },
      {
        text: "Message the teacher to ask if she really sent it",
        verdict: "ok", points: 1,
        title: "Doesn't hurt, but it wasn't needed here",
        explanation: "Checking things another way is a good habit. But here you downloaded the file yourself from the school system, so it was clear where it came from."
      }
    ]
  }
];
