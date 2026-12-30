export const SIGNALS = [
  { id: "price", label: "Unrealistically low price" },
  { id: "contact", label: "No company number, address or phone" },
  { id: "payment", label: "Only advance bank transfer or cryptocurrency" },
  { id: "reviews", label: "Suspicious reviews or none at all" },
  { id: "age", label: "The website has only existed for a short time" },
  { id: "pressure", label: "Countdown and pressure to buy quickly" }
];

export const SECTIONS = [
  { id: "contact", label: "Contact and company", icon: "users" },
  { id: "payment", label: "Payment and delivery", icon: "creditCard" },
  { id: "reviews", label: "Reviews", icon: "star" },
  { id: "about", label: "About the site", icon: "info" }
];

export const SHOPS = [
  {
    id: "sneakerdeal",
    fake: true,
    context: "An ad for branded trainers at a fraction of the price popped up on Instagram. You clicked it.",
    domain: "sneakerdeal-outlet.shop",
    name: "SneakerDeal",
    color: "#7c3aed",
    banner: "Mega sale ends in 09:59 – only a few pairs left!",
    product: { name: "Air Classic trainers", price: 39, oldPrice: 179 },
    sections: {
      contact: "Only a contact form. The site lists no company number, company address or phone number.",
      payment: "Payment only by advance bank transfer to an account abroad. Card payment and cash on delivery are not possible.",
      reviews: [
        { name: "Emma", stars: 5, text: "Great shop!!! Recommend 100%" },
        { name: "Liam", stars: 5, text: "Fast delivery, great!" },
        { name: "Chloe", stars: 5, text: "Best shop, great prices!!!" }
      ],
      reviewsNote: "All the reviews are from the same day and the shop doesn't appear on independent review sites at all.",
      about: "The domain was registered 11 days ago. The terms and conditions are short and machine-translated."
    },
    flags: ["price", "contact", "payment", "reviews", "age", "pressure"],
    explanation: "Almost every warning sign is here: a discount of over 75 %, no company details, payment only in advance to an account abroad, reviews written on one day, a site only a few days old and a countdown meant to make you buy without thinking. The money would disappear and the trainers would never arrive."
  },

  {
    id: "rychloshop",
    fake: false,
    context: "You want to buy headphones. You know the SwiftShop address and you've shopped here several times.",
    domain: "www.swiftshop.ie",
    name: "SwiftShop",
    color: "#ea580c",
    product: { name: "SoundGo wireless headphones", price: 89, oldPrice: 99 },
    sections: {
      contact: "SwiftShop Ltd, company no. 654321, 12 Valley Road, Cork. Customer line and email, collection points in Cork and Dublin.",
      payment: "Card payment, Apple Pay / Google Pay, cash on delivery and payment on collection. Returns within 14 days.",
      reviews: [
        { name: "Conor", stars: 5, text: "Ordered on Monday, at home on Wednesday. No problems." },
        { name: "Aoife", stars: 3, text: "Goods fine, but the courier came a day late." },
        { name: "Sean", stars: 4, text: "Complaint sorted within a week, happy." }
      ],
      reviewsNote: "Rated 4.6 out of 5 from more than 2,000 reviews on an independent review site. The shop replies to critical reviews too.",
      about: "On the market since 2012. The terms and conditions and the returns policy are detailed and in English."
    },
    flags: [],
    explanation: "This is a trustworthy shop: complete company details, several payment methods including cash on delivery, a normal discount, a long history and reviews that include critical ones. This is exactly what a shop you can trust looks like."
  },

  {
    id: "elektromax",
    fake: true,
    context: "Someone in a Facebook group shared a link: “New phone for a fifth of the price, hurry before it sells out!”",
    domain: "elektromax24.store",
    name: "ElektroMax24",
    color: "#0891b2",
    product: { name: "Nova X Pro 256 GB phone", price: 199, oldPrice: 999 },
    sections: {
      contact: "ElektroMax24, 1 O'Connell Street, Dublin 1. Phone +353 1 600 0111.",
      payment: "Payment in advance by bank transfer or cryptocurrency (10 % off when paying in crypto). Cash on delivery is not possible.",
      reviews: [],
      reviewsNote: "There are no reviews on the site. On an independent review site the shop has 2 ratings, both 1 star: “I paid and the goods never arrived.”",
      about: "The domain was registered 3 weeks ago."
    },
    flags: ["price", "payment", "reviews", "age"],
    explanation: "There is a contact address, but anyone can write an address. The other signs are what matter: a phone for a fifth of the price, payment only in advance or in cryptocurrency (you can't get the money back), negative reviews elsewhere online and a site only a few weeks old."
  },

  {
    id: "cajovna",
    fake: false,
    context: "A friend recommended a small online tea shop where she buys herself. She sent you the address.",
    domain: "www.lindentea.ie",
    name: "The Linden Tea House",
    color: "#15803d",
    product: { name: "Sencha green tea, 100 g", price: 8.5, oldPrice: null },
    sections: {
      contact: "The Linden Tea House, Jane Linden, company no. 512378, 5 Main Street, Galway. Phone and email, a physical tea room with opening hours.",
      payment: "Card payment, bank transfer or cash on delivery. Collection in person at the tea room.",
      reviews: [
        { name: "Niamh", stars: 5, text: "Excellent tea, the parcel even came with a handwritten note." },
        { name: "Oisin", stars: 4, text: "Quality tea, only the delivery took 4 days." }
      ],
      reviewsNote: "There are only a few reviews, but they are varied, specific and from different months. A small shop doesn't have thousands of ratings.",
      about: "The online shop has been running since 2016 alongside the physical tea room."
    },
    flags: [],
    explanation: "A small shop with few reviews can be completely fine. It has full details about the owner and a physical shop, normal prices, several payment methods and has been running for years. Few reviews alone are not a warning sign – what's suspicious is reviews that look made up."
  },

  {
    id: "modastyle",
    fake: true,
    context: "While you were looking for a winter jacket, the search engine showed you an ad for an online shop you had never seen before.",
    domain: "modastyle-sale.com",
    name: "ModaStyle",
    color: "#db2777",
    banner: "37 people are viewing this product right now. Only 2 left!",
    product: { name: "Nordic winter jacket", price: 79, oldPrice: 95 },
    sections: {
      contact: "Only the email info@modastyle-sale.com. The company, company number and address are not listed anywhere.",
      payment: "Card payment or cash on delivery.",
      reviews: [
        { name: "Anna K.", stars: 5, text: "Amazing quality, amazing price, amazing shop!" },
        { name: "Paul M.", stars: 5, text: "Amazing jacket, amazingly fast delivery!" },
        { name: "Jessica S.", stars: 5, text: "Amazing! Will definitely order again, amazing prices!" }
      ],
      reviewsNote: "There are 120 reviews on the site, all with 5 stars, written in the same style and most of them on the same day.",
      about: "The domain has existed for 2 months. The terms and conditions mistakenly mention the name of a completely different shop."
    },
    flags: ["contact", "reviews", "age", "pressure"],
    explanation: "This shop is tricky – the price looks normal and you can pay by card or cash on delivery. But it gives itself away with the missing company details, reviews written by one hand, a short history, copied terms and conditions and the fake “37 people are viewing”. Shops like this often send cheap knock-offs or nothing at all."
  }
];
