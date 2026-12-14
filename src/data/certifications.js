// Naya certificate daalna ho to kisi bhi block ko copy karke list me paste karo aur badal do.
// group: "professional" (left column) ya "workshop" (right column).
// Newest upar rakho. Order isi file ka order hota hai.
// link: certificate ka Drive link ya credential ka link. Khali ho to button chhup jata hai.
// expires, badge, bullets: na chahiye to "" ya [] rehne do.

export const certifications = [
  {
    group: "professional",
    slug: "mckinsey-forward",
    title: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    date: "Dec 2026",
    bullets: [
      "Practiced breaking down complex problems, prioritizing key questions and presenting recommendations clearly.",
      "Explored ways to adapt to change, build resilience and choose digital tools for everyday work.",
    ],
    skills: ["Problem Solving", "Communication", "Adaptability", "Resilience", "Digital Skills"],
    link: "https://drive.google.com/file/d/1gCGPJOh15zJbGoxf20isnOsOARpFU2Ml/view?usp=sharing",
    digitalBadge: {
      image: "/images/logos/mckinsey-forward.png",
      url: "https://www.credly.com/badges/9e815e2c-0fc6-4fcd-98cb-ddcdcbbfe090/public_url",
    },
  },
  {
    group: "professional",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services via Coursera",
    date: "Nov 2026",
    expires: "",
    badge: "",
    bullets: [
      "Completed an introductory course on AWS cloud computing, covering compute, storage and networking services.",
      "Explored how AWS and its customers share security responsibilities and how usage affects cloud costs.",
    ],
    skills: ["AWS", "Cloud Computing", "Cloud Security", "Cloud Pricing"],
    link: "https://coursera.org/verify/6OKTAT0BQMMM",
  },
  {
    group: "professional",
    title: "Git and GitHub track",
    issuer: "DataCamp",
    date: "Oct 2026",
    expires: "",
    badge: "",
    bullets: [
      "Completed four courses: Introduction to Git, Intermediate Git, Introduction to GitHub Concepts and Intermediate GitHub Concepts.",
      "Covers branching, merge conflicts, remote repos, pull requests, GitHub Projects, Actions and security features.",
    ],
    skills: ["Git", "GitHub", "GitHub Actions", "Version Control"],
    link: "https://drive.google.com/file/d/1obI3UzT60iGsNhenyvdCNrBMON7uDW7o/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "professional",
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    date: "Aug 2026",
    expires: "Aug 2028",
    badge: "",
    bullets: [
      "Covers how AI agents plan, use tools and run workflows, including multi-agent systems.",
      "Includes LangChain, OpenAI Agents SDK and Model Context Protocol (MCP).",
    ],
    skills: ["LangChain", "OpenAI Agents SDK", "MCP", "Multi-Agent Systems"],
    link: "https://drive.google.com/file/d/1wbIWRgXP7E8zu21UuCNhr1l7MlIJRdi2/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "professional",
    title: "IoT for Everyone",
    issuer: "HEC Pakistan",
    date: "Jul 2026",
    expires: "",
    badge: "",
    bullets: [
      "Introduction to IoT: history, trends and core concepts.",
      "Covers IoT architectures, devices, user interfaces and communication protocols.",
    ],
    skills: ["Internet of Things (IoT)"],
    link: "https://drive.google.com/file/d/1sp1G1VEZKC5HQdHqA0MONVgR2Wh_rz7r/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "professional",
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    date: "Mar 2025",
    expires: "",
    badge: "",
    bullets: [
      "Non-technical introduction to AI, machine learning and neural networks.",
      "Covers how AI projects are built and how AI is applied in organisations.",
    ],
    skills: ["Artificial Neural Networks", "Data Science"],
    link: "https://drive.google.com/file/d/1ybONQYInX5X9BydBHuw5szrRTlmf7yOe/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "professional",
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan",
    date: "Mar 2025",
    expires: "",
    badge: "",
    bullets: [
      "Python basics, including variables and calculations.",
      "Core programming tools such as functions and loops.",
    ],
    skills: ["Python", "Object-Oriented Programming (OOP)"],
    link: "https://drive.google.com/file/d/1Sv6UBLUpFscoBUOOZv-hxddlyy9gY1Cu/view", // PASTE CERTIFICATE LINK HERE
  },
  
  {
    group: "workshop",
    title: "Generative AI Application Developer",
    issuer: "HEC Pakistan",
    date: "May 2026",
    expires: "",
    badge: "Top Performer, Pak Angels Cohort 3",
    bullets: [
      "Recognised as a Top Performer in the program.",
      "Covers Generative AI concepts, prompt engineering and building AI-powered applications.",
    ],
    skills: ["Generative AI", "Prompt Engineering", "Web Application Development"],
    link: "https://drive.google.com/file/d/1h5nva6m2Ig497PHG-FtC4ifXIBRPt207/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "workshop",
    title: "Python for Working Professionals (Webinar)",
    issuer: "UniAthena",
    date: "Mar 2026",
    expires: "",
    badge: "",
    bullets: [
      "Practical Python for business, focused on automation and data handling.",
    ],
    skills: ["Python", "Automation"],
    link: "https://drive.google.com/file/d/1sF6uKaGunQhDVYisF9iNRwXdQLq4OnTK/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "workshop",
    title: "AI Mastery Bootcamp",
    issuer: "Hiba Skills Academy",
    date: "Aug 2025",
    expires: "",
    badge: "",
    bullets: [
      "Completed a 3-day bootcamp introducing AI.",
    ],
    skills: ["Artificial Intelligence"],
    link: "https://drive.google.com/file/d/1dXVtmFu3ulQF65OxJ1J9vxsoSJTMqOup/view", // PASTE CERTIFICATE LINK HERE
  },
  {
    group: "workshop",
    title: "Build With AI Workshop",
    issuer: "Google Developer Groups",
    date: "Apr 2025",
    expires: "",
    badge: "",
    bullets: [
      "Built a full-stack Resume Match Maker using the Gemini API, a FastAPI backend and a Streamlit frontend, which helps users find skill gaps and tailor resumes to job descriptions.",
    ],
    skills: ["FastAPI", "Gemini API", "Streamlit", "Local LLMs"],
    link: "https://drive.google.com/file/d/1Q0zL9dJyb1LQjrJ492t4TWxh32Le6e3n/view", // PASTE CERTIFICATE LINK HERE
  },
];