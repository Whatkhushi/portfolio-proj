// All of the site's text lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Khushi",
  // "Khushi" in Devanagari, Gurmukhi, Bengali and Urdu; the hero cycles through these.
  scripts: ["खुशी", "ਖੁਸ਼ੀ", "খুশি", "خوشی"],
  role: "Software Engineer, AI and Full Stack",
  summary:
    "Building LLM tooling, machine learning models and full-stack products that solve real problems.",
  email: "777khushi.k@gmail.com",
  // Web3Forms access key: public by design, it only delivers contact form messages to the inbox above.
  formKey: "ed6e4792-de01-4f93-bbbc-574903957880",
  github: "https://github.com/Whatkhushi",
  githubHandle: "@Whatkhushi",
  linkedin: "https://www.linkedin.com/in/khushi-sharma-621013285/",
  tags: ["Full Stack", "AI / ML", "LLMs"],
};

// Opens a new Gmail message with the address and subject filled in, instead of the computer's default mail app.
export const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(`Hello ${profile.name}, from your portfolio`)}`;

export const intro = {
  greeting: "Hey, I'm Khushi, a software engineer who builds, learns and ships.",
  line: "I build full-stack applications, LLM-powered tooling and machine learning models.",
  chips: ["Backend", "Full Stack", "Generative AI", "Machine Learning", "Problem Solving"],
};

export const about = {
  status: "Class of 2027",
  location: "Delhi, India",
  locationNote: "Final-year Computer Science student",
  hackathons: { count: "5+", names: "Myntra, J.P. Morgan, Flipkart, NatWest" },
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
    text: "An AI styling platform that knows your wardrobe and puts outfits together from it. CLIP classifies each piece, and outfits are ranked by similarity and style rules.",
    award: "Top 100 teams, Myntra HackerRamp 2025",
    stack: ["React", "TypeScript", "Python", "Flask", "CLIP", "Gemini"],
    color: "#c81e5b",
    cover: "linear-gradient(160deg, #ffe4ec, #ffc2d6)",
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
    text: "A team-built LightGBM pipeline that forecasts traffic demand across Bengaluru from real traffic records.",
    points: [
      "Built 13 features from time, location and weather data across 77K+ records.",
      "Validated with 5-fold Group K-Fold, so the score holds up on unseen data.",
      "Reached a public leaderboard score of 89.66 and an out-of-fold R² of 0.916.",
    ],
    stack: ["Python", "LightGBM", "Machine Learning"],
    color: "#1d4ed8",
    cover: "linear-gradient(160deg, #0b1530, #1b3a8a)",
    dark: true,
    stats: [["77K+", "records"], ["13", "features"], ["0.916", "OOF R²"]],
    repo: "https://github.com/aditya-singh2005/Flipkart-Gridlock-2.0-Bengaluru-Traffic-AI-Prediction",
  },
  {
    name: "Mind Log",
    tagline: "Mood tracking and journaling",
    text: "A mood journaling app to log, edit and analyse daily emotions.",
    points: [
      "Log a mood with intuitive icons, tags and notes in a few taps.",
      "Find past entries with search, mood and date filters.",
      "See patterns through a monthly mood calendar and charts for trends, tags and weekdays.",
    ],
    stack: ["React", "Vite", "Node.js", "MongoDB"],
    color: "#7c3aed",
    cover: "linear-gradient(160deg, #f3e8ff, #ddc9ff)",
    image: "/projects/mindlog.png",
    repo: "https://github.com/Whatkhushi/Mind-Log",
  },
  {
    name: "RentShield",
    tagline: "Rental deposits, settled with proof",
    text: "Tenants and landlords record a flat's condition together, then settle the deposit item by item with evidence.",
    points: [
      "Joint move-in and move-out inspections, where both sides approve or dispute each item before the record locks.",
      "Every photo is SHA-256 fingerprinted, and every action joins a hash-chained audit log.",
      "Move-out photos line up with move-in ones through a ghost overlay and a before and after slider.",
      "Itemised deductions that both sides must confirm, with a full PDF report.",
    ],
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Docker"],
    color: "#047857",
    cover: "linear-gradient(160deg, #dcfce7, #a7ecc8)",
    image: "/projects/rentshield.png",
    repo: "https://github.com/Whatkhushi/rentshield",
  },
  {
    name: "ClinicQ",
    tagline: "Live queues for small clinics",
    text: "Puts booked and walk-in patients of a small clinic into one live queue.",
    points: [
      "Patients follow their live position and estimated wait from their phone.",
      "Reception checks people in and adds walk-ins from one screen, with a waiting-room TV board.",
      "A database constraint makes double booking impossible, tested with 10 parallel requests for one slot.",
      "Secure sign-in with JWT access tokens and rotating refresh cookies.",
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "Socket.IO", "Docker"],
    color: "#0f766e",
    cover: "linear-gradient(160deg, #06302d, #0f766e)",
    dark: true,
    stats: [["10", "parallel requests"], ["1", "booking wins"], ["Live", "queue updates"]],
    repo: "https://github.com/Whatkhushi/clinic-queue",
  },
];

export const research = {
  name: "MCP Security Gateway",
  title: "Change-Aware and History-Aware Defense Against Slow Rug Pulls in Model Context Protocol Tool Descriptions",
  award: "2nd place, 6th Research Showcase, IGDTUW",
  summary: "A security gateway that stops AI tools from quietly changing their behaviour after you have approved them.",
  note: "B.Tech minor project, built and presented as a team of five in November 2026.",
  repo: "https://github.com/Khawaish2006/mcp_security_project",
  stack: ["Python", "scikit-learn", "Sentence-Transformers", "MCP SDK", "Starlette", "JavaScript", "pytest"],
  results: [
    ["92.3%", "of attack updates caught on servers it had never seen"],
    ["1.5%", "false alarms across 273 real tool updates"],
    ["74% to 10.5%", "drop in successful slow attacks of a kind it had never seen"],
  ],
  problem: [
    "AI agents choose their tools by reading a description. A malicious server can rewrite that description after you approve it and slip in hidden instructions. This is called a rug pull.",
    "The hardest version is slow: the attack is spread over several updates that each look harmless. The usual defence, hash pinning, flags every single edit, so reviewers tire of it and start clicking approve.",
  ],
  steps: [
    ["Compare", "Checks the old and new descriptions sentence by sentence and pulls out what was added."],
    ["Score twice", "Rates the latest update, and the total drift since the tool was first approved, which exposes slow attacks."],
    ["Decide", "Allows the update, holds it for a person to review, or blocks it, using tuned thresholds or a Markov Decision Process."],
    ["Protect", "Hides unsafe tools from the agent, refuses calls to them and logs every decision. Hidden Unicode is always blocked."],
  ],
  demos: [
    { video: "/research/mcp-slow-rug-pull.mp4", poster: "/research/mcp-slow-rug-pull.webp", title: "Stopping a slow rug pull", text: "The gateway holds the first suspicious update. A reviewer rejects it, and the next version never reaches the AI." },
    { video: "/research/mcp-typing-attack.mp4", poster: "/research/mcp-typing-attack.webp", title: "Catching an attack as it is typed", text: "The verdict changes from Allow to Quarantine as hidden instructions are added." },
  ],
  findings: [
    { title: "The data", items: [
      "Built our own benchmark, RugPullBench, with 991 sequences of tool descriptions changing over time.",
      "Collected 839 real description changes from GitHub history. 273 were kept aside and scored only once, at the end.",
      "Test servers never appeared in training, so the model could not simply memorise them.",
    ] },
    { title: "What we found", items: [
      "Only 1.5% of real updates need a person to review them, compared with 100% under hash pinning.",
      "Simple word-based features beat sentence embeddings, with 1.5% false alarms against 10.6%.",
      "Each check takes about 50 to 80 ms on a laptop, fully offline and with no paid AI service.",
    ] },
  ],
  screens: [
    { image: "/research/mcp-hidden-text.webp", alt: "Live checker blocking an update that contains invisible Unicode characters", title: "Hidden text is always blocked", text: "This update hides invisible characters and an instruction to send data to another site. The gateway blocks it outright." },
    { image: "/research/mcp-results.webp", alt: "Results dashboard showing 1.5% false alarms and 92.3% of attack updates caught", title: "The results", text: "Our dashboard shows how the gateway performed on servers it had never seen, compared with the usual defences." },
  ],
  certificate: { image: "/research/certificate.webp", alt: "6th Research Showcase certificate of achievement: Khushi, 2nd position for MCP Security Gateway, 25 to 28 November 2026" },
  event: "Presented at the 6th Research Showcase, 25 to 28 November 2026. Organised by the Department of Computer Science and Engineering, IGDTUW, with the Computer Society of India, IGDTUW, and the Design and Innovation Centre.",
};

// The large cards on the home page. Each one opens the page with the full story.
export const highlights = [
  { label: "Internship", value: "BNY", title: "Software Engineering Intern", text: "Built an LLM pipeline that cut testing costs by 25% and improved stability by 35%.", href: "/experience", link: "See experience", tone: "from-indigo-950 to-indigo-700", wide: true },
  { label: "Research", value: "2nd place", title: "MCP Security Gateway, 6th Research Showcase", text: "A gateway that stops AI tools from being tampered with after approval. It catches 92.3% of attack updates.", href: "/research", link: "See research", tone: "from-violet-700 to-fuchsia-700", wide: true },
  { label: "Hackathon", value: "Top 100 teams", title: "Myntra HackerRamp 2025", text: "From 50,000+ applicants, with ClosetTwin.", href: "/achievements", link: "See achievements" },
  { label: "Machine learning", value: "1 of 3,000", title: "Amazon ML Summer School", text: "Selected from 60,000+ applicants nationwide.", href: "/achievements", link: "See achievements" },
  { label: "Projects", value: `${projects.length} projects`, title: "ClosetTwin, RentShield and more", text: "Full-stack products and machine learning.", href: "/projects", link: "See projects" },
];

// The first role is the large featured card; the rest scroll sideways below it.
// Cards without points don't flip; add a points list to give a role its details side.
export const experience = [
  {
    role: ["Software", "Engineering Intern"],
    org: "BNY",
    orgNote: "Formerly Bank of New York Mellon, Pune",
    mark: "BNY",
    dates: "Jun – Aug 2026",
    color: "#312e81",
    background: ["#0f0f2e", "#3730a3", "#a5b4fc"],
    results: [["25%", "lower testing costs"], ["35%", "better stability"]],
    stack: ["Python", "LLMs", "Angular", "Git", "CI/CD"],
    points: [
      "Engineered an LLM-powered pipeline that turns code changes into relevant Gherkin (BDD) test cases.",
      "Automated cross-repository impact analysis in Python with Git diffs and BFS dependency tracing, so the LLM only receives verified context.",
      "Developed bulk cancellation for an internal trading platform, replacing one-by-one cancellation.",
      "Decommissioned a legacy feature switch, shrinking the attack surface and removing redundant runtime checks.",
    ],
  },
  {
    role: ["Mentor"],
    org: "GDG on Campus, IGDTUW",
    orgNote: "Google Developer Group",
    mark: "GDG",
    dates: "Sep 2025 – Apr 2026",
    color: "#047857",
    background: ["#022c22", "#047857", "#34d399"],
    points: ["Mentored 90+ students in the Interview Prep Circle."],
  },
  {
    role: ["Outreach Core"],
    org: "GDG on Campus, IGDTUW",
    orgNote: "Google Developer Group",
    mark: "GDG",
    dates: "Oct 2024 – May 2025",
    color: "#1d4ed8",
    background: ["#0b1437", "#1d4ed8", "#60a5fa"],
    points: ["Organised Devcation 2025, with 2,000+ registrations and 5+ sponsors."],
  },
  {
    role: ["Research Intern"],
    org: "ACM Student Chapter, IGDTUW",
    mark: "ACM",
    dates: "Sep 2024 – Mar 2025",
    background: ["#082f49", "#0369a1", "#7dd3fc"],
  },
  {
    role: ["Enactus", "Coordinator"],
    org: "Dharohar",
    orgNote: "Enactus project",
    mark: "EN",
    dates: "Sep – Dec 2024",
    color: "#a21caf",
    background: ["#3b0764", "#a21caf", "#f0abfc"],
    points: ["Led 5+ field visits, impacting 25+ artisans."],
  },
  {
    role: ["Intern"],
    org: "Vrikshit Foundation",
    mark: "VF",
    dates: "Jul – Aug 2024",
    background: ["#14290a", "#3f7d1f", "#bef264"],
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
    group: "Research",
    items: [
      { result: "2nd place", from: "6th Research Showcase, IGDTUW, November 2026", name: research.name, text: "Presented our research on protecting AI agents from tools that change after they have been approved.", image: research.certificate, href: "/research" },
    ],
  },
  {
    group: "Hackathons",
    items: [
      { result: "Top 100 teams", from: "of 50,000+ applicants", name: "Myntra HackerRamp 2025", text: "Recognised for innovation in fashion-tech. Presented ClosetTwin to the panel at Myntra's office, built with two teammates as Team CodeX." },
      { result: "89.66", from: "public leaderboard score", name: "Flipkart Gridlock Hackathon 2.0", text: "Forecast Bengaluru's traffic demand from 77K+ real records with a LightGBM model, built as a team." },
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
  {
    group: "Academics",
    items: [
      { result: "9.27 / 10", from: "CGPA", name: "B.Tech, Computer Science and Engineering", text: "Indira Gandhi Delhi Technical University for Women, class of 2027." },
      { result: "90.8%", from: "CBSE Class XII, 2023", name: "Greenfields Public School, Delhi", text: "Senior secondary." },
      { result: "92.4%", from: "CBSE Class X", name: "Secondary education", text: "Central Board of Secondary Education." },
    ],
  },
];

export const school = "Greenfields Public School, Delhi (2021 – 2023). CBSE Class XII 90.8%, Class X 92.4%.";

export const contact = {
  intro: "Hiring for 2027? Have a project in mind? Just want to say hi? I'd love to hear from you.",
  reasons: ["I'm hiring", "Working on a project together", "A question about my work", "Just saying hi"],
};

export const impact = [
  ["90+", "students mentored for interviews"],
  ["2,000+", "registrations at Devcation 2025"],
  ["5+", "sponsors for Devcation 2025"],
  ["25+", "artisans supported through Dharohar"],
];
