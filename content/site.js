// All of the site's text lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Khushi",
  // "Khushi" in Devanagari, Gurmukhi, Bengali and Urdu; the hero cycles through these.
  scripts: ["खुशी", "ਖੁਸ਼ੀ", "খুশি", "خوشی"],
  role: "Software Engineer, AI and Full Stack",
  summary:
    "Building LLM tooling, machine learning models and full-stack products that solve real problems.",
  email: "777khushi.k@gmail.com",
  github: "https://github.com/Whatkhushi",
  githubHandle: "@Whatkhushi",
  linkedin: "https://www.linkedin.com/in/khushi-621013285/",
  tags: ["Full Stack", "AI / ML", "LLMs"],
};

export const intro = {
  greeting: "Hey, I'm Khushi, a software engineer who builds, learns and ships.",
  line: "I build full-stack applications, LLM-powered tooling and machine learning models.",
  chips: ["Backend", "Full Stack", "Generative AI", "Machine Learning", "Problem Solving"],
};

export const about = {
  status: "Class of 2027",
  location: "Delhi, India",
  locationNote: "Final-year Computer Science student",
  hackathons: { count: "4", names: "Myntra, J.P. Morgan, Flipkart, NatWest" },
  internship: {
    title: "Software Engineering Intern at BNY",
    text: "Built an LLM pipeline that cut testing costs by 25% and improved stability by 35%.",
  },
  degree: {
    title: "B.Tech: Computer Science and Engineering",
    school: "Indira Gandhi Delhi Technical University for Women",
    from: "2023",
    to: "2027",
  },
  cgpa: 9.27,
  mentoring: { count: "90+", text: "students mentored at GDG IGDTUW" },
};

export const projects = [
  {
    name: "ClosetTwin",
    alias: "Digital Twin Closet",
    tagline: "Your wardrobe, styled by AI",
    text: "An AI styling platform that knows your wardrobe and puts outfits together from it.",
    award: "Top 100 teams, Myntra HackerRamp 2025",
    highlights: [
      "Sorts clothes from a photo with CLIP, at 90% style classification accuracy.",
      "Ranks outfits with a 60:40 blend of visual similarity and style rules.",
      "Suggests looks through an AI stylist, seasonal edits and lookboards.",
    ],
    stack: ["React", "TypeScript", "Python", "Flask", "CLIP", "Gemini"],
    video: "/projects/closettwin.mp4",
    image: "/projects/closettwin-poster.png",
    repo: "https://github.com/Whatkhushi/Digital-Twin-Closet",
    details: {
      recognition:
        "Top 100 teams in Myntra WeForShe HackerRamp 2025, presented to the panel at Myntra's office. Built with two teammates as Team CodeX.",
      sections: [
        {
          title: "Why we built it",
          items: [
            "Full closet, nothing to wear. People forget what they own, so they buy near-duplicates and wear half of it.",
            "Myntra sees what you buy, not what is already in your wardrobe. That gap makes recommendations generic.",
          ],
        },
        {
          title: "How it works",
          items: [
            "Zero-shot wardrobe classification with CLIP and precomputed text embeddings, at 90% style classification accuracy.",
            "Cosine-similarity retrieval, with outfits ranked by a 60:40 similarity and rule-based score covering colour, style, occasion and compatibility.",
            "LLM-powered lookboards.",
          ],
        },
        {
          title: "What it does",
          items: [
            "Digital wardrobe: upload a photo, and CLIP sorts it by type, style, colour and pattern.",
            "Style Card: your closet turned into a style profile, in words people really use.",
            "AI outfits: pick a piece you own and get a full look around it.",
            "Lookboards and seasonal looks: ask for a vibe, or start from Navratri, Diwali or a college fest.",
            "Challenges and leaderboards: daily styling tasks, with a friends-only board.",
          ],
        },
        {
          title: "What we learned",
          items: [
            "Early versions slowed down as wardrobes grew, so we optimised the embeddings and made outfit generation faster.",
            "Keeping the wardrobe and catalogue in sync taught us to plan for errors and have a fallback.",
            "A good recommendation is not enough by itself. It landed much better once it looked good too.",
          ],
        },
        {
          title: "What we would do next",
          items: [
            "Match outfits against Myntra's live catalogue.",
            "Smarter outfit logic for colour, season and complete looks.",
            "Recreate celebrity and trend looks using clothes you already have.",
          ],
        },
      ],
    },
  },
  {
    name: "Bengaluru Traffic Prediction",
    tagline: "Flipkart Gridlock Hackathon 2.0",
    text: "Forecasts traffic demand across Bengaluru from real records. A team project.",
    highlights: [
      "13 features built from time, location and weather data.",
      "LightGBM model validated with 5-fold Group K-Fold.",
      "Public leaderboard score of 89.66.",
    ],
    stack: ["Python", "LightGBM", "Machine Learning"],
    stats: [["77K+", "records"], ["13", "features"], ["0.916", "OOF R²"]],
    repo: "https://github.com/aditya-singh2005/Flipkart-Gridlock-2.0-Bengaluru-Traffic-AI-Prediction",
  },
  {
    name: "Mind Log",
    tagline: "Mood tracking and journaling",
    text: "A mood tracking platform to log, edit and analyse daily emotions.",
    highlights: [
      "Quick logging with intuitive mood icons, tags and notes.",
      "Smart filters to find past entries.",
      "Dashboards that visualise trends over time.",
    ],
    stack: ["React", "Vite", "Node.js", "MongoDB"],
    image: "/projects/mindlog.png",
    repo: "https://github.com/Whatkhushi/Mind-Log",
  },
  {
    name: "RentShield",
    tagline: "Rental deposits, settled with proof",
    text: "Helps tenants and landlords record a flat's condition together and settle the deposit fairly.",
    highlights: [
      "Joint move-in and move-out inspections with photo comparison.",
      "SHA-256 fingerprinted uploads and a hash-chained audit log.",
      "Itemised deductions that both sides must agree to.",
    ],
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Docker"],
    image: "/projects/rentshield.png",
    repo: "https://github.com/Whatkhushi/rentshield",
  },
  {
    name: "ClinicQ",
    tagline: "Live queues for small clinics",
    text: "Puts booked and walk-in patients into one live queue.",
    highlights: [
      "Patients follow their position and estimated wait by phone.",
      "A database constraint makes double booking impossible.",
      "Tested with 10 parallel requests for a single slot.",
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "Socket.IO", "Docker"],
    stats: [["10", "parallel requests"], ["1", "booking wins"], ["Live", "queue updates"]],
    repo: "https://github.com/Whatkhushi/clinic-queue",
  },
];

export const experience = [
  {
    group: "Internships",
    items: [
      {
        role: "Software Engineering Intern",
        org: "BNY",
        note: "Formerly Bank of New York Mellon. Pune, on-site",
        dates: "Jun – Aug 2026",
        results: [["25%", "lower testing costs"], ["35%", "better stability"]],
        points: [
          "Engineered an LLM-powered pipeline that turns code changes into relevant Gherkin (BDD) test cases, using prompt and context engineering.",
          "Automated cross-repository impact analysis in Python using Git diffs, service metadata and BFS dependency tracing, so the LLM only receives verified context.",
          "Developed bulk cancellation for an internal trading platform, letting users cancel multiple items and trades in a single action.",
          "Decommissioned a legacy feature switch across the UI, shrinking the attack surface and removing redundant runtime checks.",
        ],
        stack: ["Python", "LLMs", "Angular", "Git", "CI/CD"],
      },
      {
        role: "Research Intern",
        org: "ACM Student Chapter, IGDTUW",
        dates: "Sep 2024 – Mar 2025",
      },
      {
        role: "Intern",
        org: "Vrikshit Foundation",
        note: "Part-time",
        dates: "Jul – Aug 2024",
      },
    ],
  },
  {
    group: "Leadership and community",
    items: [
      {
        role: "Mentor",
        org: "Google Developer Group on Campus, IGDTUW",
        dates: "Sep 2025 – Apr 2026",
        points: ["Mentored 90+ students in the Interview Prep Circle."],
      },
      {
        role: "Campus Ambassador",
        org: "GirlScript Summer of Code",
        dates: "Jun – Aug 2025",
      },
      {
        role: "Outreach Core",
        org: "Google Developer Group on Campus, IGDTUW",
        dates: "Oct 2024 – May 2025",
        points: ["Organised Devcation 2025, with 2,000+ registrations and 5+ sponsors."],
      },
      {
        role: "Coordinator, Dharohar",
        org: "Enactus",
        dates: "Sep – Dec 2024",
        points: ["Led 5+ field visits, impacting 25+ artisans."],
      },
    ],
  },
];

export const skills = [
  ["Languages", ["Python", "C++", "C", "JavaScript", "SQL"]],
  ["AI Systems", ["Generative AI", "LLMs", "Prompt Engineering", "AI Agents"]],
  ["Machine Learning", ["Scikit-learn", "LightGBM", "NumPy", "Pandas", "Matplotlib"]],
  ["Backend", ["Node.js", "Express.js", "REST APIs", "JWT Authentication"]],
  ["Web", ["React.js", "Angular", "Tailwind CSS", "HTML", "CSS"]],
  ["Databases and Data", ["MySQL", "MongoDB", "Data Pipelines", "Data Processing"]],
  ["Tools", ["Git", "GitHub", "CI/CD", "Jupyter Notebook"]],
  ["Fundamentals", ["Data Structures and Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks"]],
];

export const achievements = [
  {
    group: "Hackathons",
    items: [
      { result: "Top 100 teams", from: "of 50,000+ applicants", name: "Myntra HackerRamp 2025", text: "Recognised for innovative solutions in fashion-tech with ClosetTwin." },
      { result: "Top 600+", from: "of 50,000 applicants", name: "J.P. Morgan Code for Good 2025", text: "Selected from applicants across India." },
      { result: "Top 500", from: "after the coding round", name: "NatWest Code for Purpose", text: "Advanced after qualifying through the coding round." },
    ],
  },
  {
    group: "Programmes and scholarships",
    items: [
      { result: "1 of 3,000", from: "of 60,000+ applicants", name: "Amazon ML Summer School, Aug 2025", text: "Selected nationwide for training in machine learning and deep learning." },
      { result: "Scholar", from: "competitive award", name: "Linux Foundation LiFT Scholarship 2025", text: "Awarded for open-source and Linux technologies." },
    ],
  },
];

export const school = "Greenfields Public School, Delhi (2021 – 2023). CBSE Class XII 90.8%, Class X 92.4%.";

export const connect =
  "I'm always open to discussing roles, projects and new ideas. Feel free to reach out on any of these platforms!";
