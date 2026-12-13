// Pics: public/images/achievements/suparco/ ya skkillo/ me rakho, phir yahan path likho,
// jaise "/images/achievements/suparco/1.jpg". Jab tak paste nahi karti, placeholder dikhta hai.
// certificate: Drive link. Khali ho to button chhup jata hai.
// LinkedIn: use the matching achievement slug so its shortcut jumps to the right post.

export const achievements = [
  {
    slug: "nasa-space-apps",
    label: "Global Nominee",
    title: "NASA International Space Apps Challenge 2026",
    event: "Astra Vitals Core",
    details:
      "Our project advanced to global judging. Mashaal Ali and I built a prototype to help astronauts spot changes in their health when a reply from Earth could take minutes.",
    tags: ["Space Health", "Anomaly Detection", "Data Visualization"],
    bullets: [
      "The dashboard tracks heart rate, blood pressure, blood sugar, temperature, sleep and mood against each astronaut's usual readings.",
      "Trend charts and an interactive body map connect changes to spaceflight hazards. Alerts explain what changed and when to contact the flight surgeon.",
      "Across 40 simulated 180-day Mars missions, our approach flagged changes 4.7 days earlier on average than fixed thresholds, but raised more false alarms on uneventful days. We used simulated data only.",
    ],
    images: [
      "/images/achievements/nasa-space-apps/Global Nominee.png",
      "/images/achievements/nasa-space-apps/WhatsApp Image 2026-12-11 at 12.36.17 PM.jpeg",
      "/images/achievements/nasa-space-apps/1.png",
      "/images/achievements/nasa-space-apps/2.png",
      "/images/achievements/nasa-space-apps/5.png",
      "/images/achievements/nasa-space-apps/6.png",
      "/images/achievements/nasa-space-apps/3.png",
      "/images/achievements/nasa-space-apps/4.png",
    ],
    links: [
      { label: "Global Nominees", href: "https://www.spaceappschallenge.org/2026/awards/global-nominees/" },
      { label: "Live App", href: "https://astravitalcore.vercel.app/" },
      { label: "View on GitHub", href: "https://github.com/AreebaaKhan/astro-health-monitor/tree/light-ui" },
    ],
  },
  {
    slug: "suparco",
    label: "3rd Place",
    title: "Innovative Ideas Competition on Rocket System Design and Future Challenges",
    event: "World Space Week Pakistan 2026",
    details:
      "Held at RESOLVE (South), SUPARCO Complex, Karachi. Team Astra Core (with one team mate Mashaal Ali), representing NED University.",
    idea: "FPGA-Accelerated Onboard Anomaly Detection for Sounding Rocket Health Monitoring",
    tags: ["FPGA", "Edge AI", "Anomaly Detection"],
    bullets: [
      "Proposed edge AI on an FPGA for real-time onboard fault detection, so the rocket does not depend entirely on ground monitoring.",
      "Used hybrid monitoring, with a lightweight AI model working alongside independent safety limits on vibration, temperature and pressure data.",
      "In simulation, the system detected all 180 injected faults with zero false safe-mode triggers across 200 simulated normal flights. Hardware validation is the next step.",
    ],
    images: [
      "/images/achievements/suparco/6.jpeg",
      "/images/achievements/suparco/1.jpeg",
      "/images/achievements/suparco/2.jpeg",
      "/images/achievements/suparco/3.jpeg",
      "/images/achievements/suparco/4.jpeg",
      "/images/achievements/suparco/5.jpeg",
      "/images/achievements/suparco/7.jpeg",
      "/images/achievements/suparco/8.jpeg",
    ], // PASTE PRESENTATION PIC PATHS HERE
    certificate: "", // PASTE CERTIFICATE DRIVE LINK HERE
  },
  {
    slug: "skkillo",
    label: "Winner",
    title: "Sync x Skkillo Backend and AI Engineering Challenge",
    event: "Online Event",
    details:
      "A one-hour backend and AI engineering internship assessment for Sync, a company building AI-powered conversational digital profiles.",
    idea: "",
    tags: ["Python", "Backend", "LLM APIs"],
    bullets: [
      "Built a robust chat completion wrapper with input validation, retries with exponential backoff and clean error handling.",
    ],
    images: [
      "/images/achievements/skkillo/leaderboard.png"
    ], // PASTE LEADERBOARD PIC PATH HERE
    certificate: "",
  },
];

export const linkedinPosts = [
  {
    slug: "nasa-space-apps",
    title: "NASA Space Apps Challenge 2026 – Global Nominee",
    note: "LinkedIn post",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7537070293173891072/",
  },
  {
    slug: "suparco",
    title: "SUPARCO World Space Week Competition",
    note: "LinkedIn post",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7514387710636220416/", // PASTE LINKEDIN POST LINK HERE
  },
  {
    slug: "skkillo",
    title: "Sync x Skkillo Challenge",
    note: "LinkedIn post",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7507426975150436353/", // PASTE LINKEDIN POST LINK HERE
  },
];