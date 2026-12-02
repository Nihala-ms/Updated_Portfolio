/*
  YOUR DETAILS LIVE HERE. Anything left empty ("" or []) is hidden from the site.
  Only write things that are true: recruiters may ask about them in interviews.
*/

export const content = {
  // Shown as an "Email me" button. Set to "" to hide it and keep only the contact form.
  email: "nihalabinthsalih@gmail.com",

  about:
    "I'm Nihala, an MCA graduate (2025) and MERN Stack developer. I completed the MERN Stack course and internship program at Luminar Technolab (2025–2026), where I built five projects. I also practice SEO and analytics, using Google Analytics 4 and Search Console on live websites.",

  // "At a glance" card in the About section (replaces the photo).
  facts: [
    ["Education", "MCA (2025), Vidya Academy of Science and Technology"],
    ["Training", "MERN Stack Course & Internship, Luminar Technolab (2025–2026)"],
    ["Also studied", "BSc Computer Science (2023), Little Flower College, Guruvayoor"],
    ["Focus", "Full-stack web development, with SEO and analytics"],
    ["Looking for", "Entry-level web developer roles"],
  ],

  internship: {
    company: "Luminar Technolab",
    role: "MERN Stack Course & Internship Program",
    period: "2025–2026",
    points: [
      "Trained in React, Node.js, Express, MongoDB and REST APIs through a full-stack development program.",
      "Built five projects: CareerPrep AI, SmartMoney, Insurance Management System, Everyday Kitchens and TripMate.",
      "Practiced building web features, working with APIs, debugging issues, and improving responsive interfaces.",
      // Add anything else that is TRUE, for example your biggest task or what your mentor reviewed.
    ],
  },

  // Projects built during the internship get a badge on their card.
  internshipProjects: ["Everyday Kitchens", "TripMate", "CareerPrep AI", "SmartMoney", "Insurance Management System"],

  // Big cards, in this order. Everything else goes into "Practice projects".
  featured: ["CareerPrep AI", "SmartMoney", "Insurance Management System", "Everyday Kitchens", "TripMate"],

  // Key features, taken from your own project descriptions.
  highlights: {
    "CareerPrep AI": ["Generates developer interview questions with Google GenAI", "Evaluates each answer you give", "Finishes with an overall performance score"],
    SmartMoney: ["Organizes your transactions in one place", "Lets you set budgets", "Helps you understand spending habits"],
    "Insurance Management System": ["Manages insurance policies and user accounts", "Handles claim submissions", "Separate user and admin workflows"],
    "Everyday Kitchens": ["Category browsing and detailed recipe pages", "Technical SEO, sitemap and Recipe structured data", "Search Console and GA4 measurement"],
    TripMate: ["Plan trips and explore destinations", "Responsive layout built with Tailwind CSS", "Uses a REST API for destination data"],
  },

  // OPTIONAL: add a challenge and a result when you have real ones. Empty boxes are skipped.
  caseStudies: {
    "CareerPrep AI": { challenge: "", result: "" },
    SmartMoney: { challenge: "", result: "" },
    "Insurance Management System": { challenge: "", result: "" },
    "Everyday Kitchens": { challenge: "", result: "" },
    TripMate: { challenge: "", result: "" },
  },

  // OPTIONAL: real numbers from Search Console, GA4 or Lighthouse, for example
  // { value: "95", label: "Lighthouse performance", note: "PDF Lite" }
  results: [],

  // Link a certificate file from your /public folder. Write the exact file name, for example "/prompt-engineering-certificate.pdf".
  certificateLinks: {
    "A Comprehensive Study on Prompt Engineering": "",
  },
};