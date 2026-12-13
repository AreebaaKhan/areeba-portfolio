// About page ka saara content. Skills, education, languages aur story yahin se aate hain.
// Naya skill daalna ho to us group ki list me ek naam add kar do.

export const aboutText = [
  "I am a final-year Computer Systems Engineering student at NED University of Engineering and Technology in Karachi. My experience comes from hands-on project work, internships including one at the State Bank of Pakistan, hackathons, competitions and teaching learners around the world.",
  "I focus on building AI applications that work reliably in practice. That needs a solid backend underneath, with secure access, sensible fallbacks when a model fails and clear handling of errors, so the answer actually reaches the user. I also enjoy explaining technical ideas, which is a big part of my teaching with Stanford's Code in Place.",
];

export const education = [
  {
    school: "NED University of Engineering and Technology",
    degree: "BE Computer Systems Engineering",
    dates: "Oct 2023 to Jun 2027",
    note: "",
  },
  {
    school: "Haroon Bahria College",
    degree: "Intermediate, Pre-Engineering",
    dates: "2023",
    note: "86%",
  },
  {
    school: "EAB PAK Navy Secondary School",
    degree: "Matriculation",
    dates: "2021",
    note: "90%",
  },
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["Python", "C", "Flask", "FastAPI", "Django", "REST APIs", "JWT", "SQLAlchemy", "Pydantic", "Alembic"],
  },
  {
    title: "AI and ML",
    items: ["TensorFlow", "Keras", "CNNs", "Transfer Learning", "scikit-learn", "NumPy", "Pandas", "Matplotlib", "LangChain", "LangGraph", "Multi-Agent Systems", "LLM APIs"],
  },
  {
    title: "Embedded Systems & FPGA",
    items: [
      "Embedded C", "Verilog HDL", "Vivado", "RTL Design", "Finite State Machines",
      "Digital Signal Processing", "FIR Filters", "ATmega328P", "I2C", "USART",
      "PWM", "Proteus 8", "Multisim", "MATLAB", "Microchip Studio",
    ],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML", "CSS", "Streamlit"],
  },
  {
    title: "Data handling & Analytics",
    items: ["PostgreSQL", "MySQL", "SQLite", "Power BI", "Power Query", "DAX"],
  },
  {
    title: "Tools and Systems",
    items: ["Linux", "Bash", "Shell Scripting", "Git", "Postman"],
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Urdu", level: "Native" },
  { name: "German", level: "Classroom level" },
];