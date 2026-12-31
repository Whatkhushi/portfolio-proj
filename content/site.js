// All of the site's text lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Khushi",
  headline: "Software engineer building LLM tooling, machine learning and full-stack products.",
  intro:
    "Final-year Computer Science student at IGDTUW, Delhi, graduating in 2027. Previously a Software Engineering Intern at BNY.",
  email: "777khushi.k@gmail.com",
  github: "https://github.com/Whatkhushi",
  linkedin: "https://www.linkedin.com/in/khushi-621013285/",
  leetcode: "https://leetcode.com/u/khushii_05/",
  // To show a portrait in the About section, add the file to /public and set
  // photo: { src: "/khushi.jpg", width: 1200, height: 1500, alt: "Portrait of Khushi" }
  photo: null,
};

export const highlights = [
  { value: "25%", label: "lower testing costs from an LLM test pipeline at BNY" },
  { value: "Top 100", label: "teams of 50,000+ applicants, Myntra HackerRamp 2025" },
  { value: "0.916", label: "out-of-fold R² forecasting Bengaluru traffic demand" },
  { value: "9.27", label: "CGPA, B.Tech in Computer Science and Engineering" },
];

export const about = [
  "I work across the stack, from React interfaces and Node or Flask APIs to the models behind them. Most recently that has meant making language models dependable by giving them only context that has been verified.",
  "I have also mentored 90+ students through interview preparation and helped run a developer event with 2,000+ registrations. Away from work, I like meeting new people and reading about astronomy.",
];

export const experience = {
  company: "BNY",
  formerly: "formerly Bank of New York Mellon",
  role: "Software Engineering Intern",
  dates: "June to August 2026",
  place: "Pune, Maharashtra",
  lead: "Built an LLM-powered pipeline that reads a code change, works out what it affects across repositories, and writes the test scenarios for it.",
  pipeline: [
    { step: "Code change", note: "Git diff" },
    { step: "Impact analysis", note: "Service metadata and BFS dependency tracing" },
    { step: "Verified context", note: "Only confirmed dependencies go forward" },
    { step: "LLM", note: "Prompt and context engineering" },
    { step: "BDD tests", note: "Relevant Gherkin scenarios" },
  ],
  results: [
    { value: "25%", label: "reduction in testing costs" },
    { value: "35%", label: "improvement in stability" },
  ],
  points: [
    {
      title: "Cross-repository impact analysis",
      text: "Automated in Python using Git diffs, service metadata and BFS dependency tracing, so the model receives only verified context.",
    },
    {
      title: "Bulk cancellation for a trading platform",
      text: "Users of an internal platform can now cancel multiple completed items and trades in a single action instead of one by one.",
    },
    {
      title: "Legacy feature switch removal",
      text: "Decommissioned the switch across the UI, shrinking the attack surface and removing redundant checks on every render cycle.",
    },
  ],
};

export const closetTwin = {
  name: "ClosetTwin",
  year: "2025",
  summary: "An AI styling platform that knows your wardrobe and puts outfits together from it.",
  recognition:
    "Top 100 teams in Myntra WeForShe HackerRamp 2025, presented to the panel at Myntra's office. Built with two teammates as Team CodeX.",
  problem:
    "People forget what they own, so they buy near-duplicates and wear half of it. A store sees what you buy, not what is already in your wardrobe, and that gap makes its recommendations generic.",
  engineering: [
    "Zero-shot wardrobe classification with CLIP and precomputed text embeddings, at 90% style classification accuracy.",
    "Cosine-similarity retrieval, with outfits ranked by a 60:40 blend of similarity and rules for colour, style, occasion and compatibility.",
    "LLM-powered lookboards and a stylist chat.",
  ],
  features: [
    { title: "Digital wardrobe", text: "Upload a photo and CLIP sorts it by type, style, colour and pattern." },
    { title: "Style Card", text: "Your closet turned into a style profile, in words people really use." },
    { title: "AI outfits", text: "Pick a piece you own and get a full look around it." },
    { title: "Seasonal looks", text: "Start from Navratri, Diwali, monsoon or a college fest." },
    { title: "Challenges", text: "Daily styling tasks, with a leaderboard for friends." },
  ],
  learned: [
    "Early versions slowed down as wardrobes grew, so we optimised the embeddings and made outfit generation faster.",
    "Keeping the wardrobe and catalogue in sync taught us to plan for errors and always have a fallback.",
    "A good recommendation is not enough by itself. It landed much better once it looked good too.",
  ],
  next: [
    "Match outfits against a live retail catalogue.",
    "Smarter outfit logic for colour, season and complete looks.",
    "Recreate celebrity and trend looks using clothes you already have.",
  ],
  stack: "React, TypeScript, Tailwind CSS, Vite, Python, Flask, SQLite, CLIP (Hugging Face), Gemini",
  repo: "https://github.com/Whatkhushi/Digital-Twin-Closet",
  images: [
    { src: "/projects/closettwin-seasonal.png", alt: "ClosetTwin seasonal styling page with Navratri, Diwali and autumn looks", caption: "Seasonal and event styling" },
    { src: "/projects/closettwin-leaderboard.png", alt: "ClosetTwin leaderboard showing the top three stylists", caption: "Style challenge leaderboard" },
  ],
};

export const rentShield = {
  name: "RentShield",
  year: "2026",
  summary:
    "Tenants and landlords record a rental's condition together, compare it at move-out, and settle the deposit item by item with evidence.",
  points: [
    "Every upload is SHA-256 fingerprinted as it streams in, and every action joins a hash-chained audit log that a Postgres trigger keeps append-only.",
    "Optimistic locking and row locks stop two people overwriting each other or settling above the deposit.",
    "Integration tests run against a real Postgres database in GitHub Actions.",
  ],
  stack: "React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Docker",
  repo: "https://github.com/Whatkhushi/rentshield",
  image: { src: "/projects/rentshield.png", alt: "RentShield home page with a move-in and move-out photo comparison" },
};

export const projects = [
  {
    name: "Bengaluru Traffic Demand Prediction",
    context: "Flipkart Gridlock Hackathon 2.0, team project",
    text: "A LightGBM regression pipeline with 13 temporal, spatial and weather features engineered from 77,000+ traffic records. Validated with 5-fold group cross-validation, it reached an out-of-fold R² of 0.916 and a public leaderboard score of 89.66.",
    stack: "Python, LightGBM, Pandas",
    repo: "https://github.com/aditya-singh2005/Flipkart-Gridlock-2.0-Bengaluru-Traffic-AI-Prediction",
  },
  {
    name: "ClinicQ",
    context: "Appointments and live queues for small clinics",
    text: "Booked and walk-in patients share one live queue with position and estimated wait. A database constraint makes double booking impossible, and a test fires 10 parallel requests at one slot to prove that exactly one wins.",
    stack: "React, TypeScript, Express, PostgreSQL, Socket.IO, Docker",
    repo: "https://github.com/Whatkhushi/clinic-queue",
  },
  {
    name: "Mind Log",
    context: "Mood tracking and journaling",
    text: "Log daily emotions with tags and notes, filter past entries, and explore a mood calendar and trend dashboards.",
    stack: "React, Vite, Node.js, Express, MongoDB",
    repo: "https://github.com/Whatkhushi/Mind-Log",
  },
];

export const skills = [
  ["Languages", "Python, C++, C, JavaScript, SQL"],
  ["AI systems", "Generative AI, LLMs, Prompt Engineering, AI Agents"],
  ["Machine learning", "Scikit-learn, LightGBM, NumPy, Pandas, Matplotlib"],
  ["Backend", "Node.js, Express.js, REST APIs, JWT Authentication"],
  ["Web", "React.js, Tailwind CSS, HTML, CSS"],
  ["Data", "MySQL, MongoDB, Data Pipelines, Data Processing"],
  ["Tools", "Git, GitHub, CI/CD, Jupyter Notebook"],
  ["Fundamentals", "Data Structures and Algorithms, OOP, Operating Systems, DBMS, Computer Networks"],
];

export const achievements = [
  { result: "Top 100 teams", from: "of 50,000+ applicants", name: "Myntra HackerRamp 2025", text: "Recognised for innovative solutions in fashion-tech." },
  { result: "Top 600+", from: "of 50,000 applicants", name: "J.P. Morgan Code for Good 2025", text: "Selected from applicants across India." },
  { result: "1 of 3,000", from: "of 60,000+ applicants", name: "Amazon ML Summer School 2025", text: "Covered machine learning and deep learning." },
  { result: "Top 500", from: "after the coding round", name: "NatWest Code for Purpose Hackathon", text: "Advanced by qualifying through the coding round." },
  { result: "Scholar", from: "competitive award", name: "Linux Foundation LiFT Scholarship 2025", text: "Awarded for open-source and Linux technologies." },
];

export const leadership = [
  { role: "Mentor", org: "GDG IGDTUW", dates: "Sep 2025 to Mar 2026", text: "Mentored 90+ students in the Interview Prep Circle." },
  { role: "Outreach Core", org: "GDG IGDTUW", dates: "Oct 2024 to May 2025", text: "Organised Devcation 2025, with 2,000+ registrations and 5+ sponsors." },
  { role: "Coordinator, Dharohar", org: "Enactus", dates: "Sep to Dec 2024", text: "Led 5+ field visits, supporting 25+ artisans." },
];

export const education = [
  { school: "Indira Gandhi Delhi Technical University for Women", detail: "B.Tech in Computer Science and Engineering", dates: "2023 to 2027", score: "CGPA 9.27" },
  { school: "Greenfields Public School, Delhi", detail: "CBSE", dates: "2021 to 2023", score: "Class XII 90.8%, Class X 92.4%" },
];
