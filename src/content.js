/* Only write things that are true: recruiters may ask about them in interviews. */
export const content = {
  email: "nihalabinthsalih@gmail.com",

  // Big project cards, in this order. Add "E-commerce Website" back once it is live.
  featured: ["Everyday Kitchens", "Insurance Management System", "TripMate", "SmartMoney", "CareerPrep AI"],

  howIWork: [
    ["Plan", "Understand the requirement and decide on the screens, data and APIs."],
    ["Build", "Develop with React, Node.js, Express and MongoDB, using AI tools as support."],
    ["Debug", "Test, read the errors and fix issues step by step until it works."],
    ["Deploy", "Publish the app and check that the live version works."],
  ],

  // Shown on the project card. Empty or missing entries are hidden.
  caseStudies: {
    TripMate: { challenge: "I ran into bugs while connecting the API.", result: "I debugged it step by step, using AI tools as support, and got it working." },
  },

  // Put the file in /public and write its name, e.g. "/prompt-engineering.pdf"
  certificateLinks: {
    "A Comprehensive Study on Prompt Engineering": "",
  },
};