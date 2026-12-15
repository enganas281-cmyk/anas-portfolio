import photo from "../assets/anas.jpg";

/* ===== EDIT YOUR INFORMATION HERE ===== */
export const DATA = {
  name: "Anas Abdirashiid Abdinuur",
  firstName: "Anas",
  title: "Software Engineer & Technology Enthusiast",
  email: "enganas281@gmail.com",
  photo, // replace src/assets/anas.jpg to change your portrait
  cvUrl: "#contact", // e.g. "/cv.pdf" after placing your CV in the public/ folder
  social: [
    { l: "in", n: "LinkedIn", u: "https://linkedin.com/in/your-profile" },
    { l: "GH", n: "GitHub", u: "https://github.com/your-username" },
    { l: "X", n: "X / Twitter", u: "https://x.com/your-handle" },
  ],
  intro:
    "I’m a university student passionate about technology, building clean software and turning ideas into innovative solutions.",
  roles: ["Software Engineering", "Data Analysis", "Cybersecurity", "AI Engineering"],
  about: [
    "I am a university student with a strong passion for technology and a drive to build innovative solutions to real problems.",
    "My interests span software engineering, data analysis, cybersecurity and artificial intelligence. I enjoy learning new tools, writing clean code and exploring how these fields connect.",
  ],
  skills: [
    { i: "📊", t: "Data Analysis", d: "Exploring and interpreting data to uncover insights and support decisions." },
    { i: "🛡️", t: "Cybersecurity", d: "Learning to protect systems and data with a security-first mindset." },
    { i: "💻", t: "Software Engineering", d: "Designing and building reliable, maintainable applications." },
    { i: "🤖", t: "AI Engineering", d: "Exploring intelligent systems and applying AI to practical problems." },
  ],
  languages: ["Python", "JavaScript", "HTML", "CSS", "SQL"],
  tech: [{ i: "⚛️", t: "React.js", d: "Component-based library for building fast, interactive user interfaces." }],
  projects: [1, 2, 3].map((n) => ({
    t: "Project Title " + n,
    d: "Placeholder description. Replace this with a short summary of what the project does and the problem it solves.",
    tech: ["Technology", "Technology"],
    view: "#",
    gh: "https://github.com/your-username",
  })),
  services: [
    { i: "📊", t: "Data Analysis", d: "Cleaning, analysing and presenting data clearly." },
    { i: "🧩", t: "Software Development", d: "Custom software built to fit your needs." },
    { i: "🔐", t: "Cybersecurity Solutions", d: "Security-minded practices for safer systems." },
    { i: "🧠", t: "AI Engineering Solutions", d: "Applying AI to practical, real-world tasks." },
    { i: "🎨", t: "Frontend Development", d: "Modern, responsive web interfaces." },
  ],
  education: {
    level: "University Student",
    institution: "Your university name",
    field: "Your field of study",
    period: "Dates",
  },
  // Optional: your own backend URL (e.g. Formspree). Empty = opens the visitor's email app.
  formEndpoint: "",
};
/* ======================================= */

export const NAV = ["Home", "About", "Skills", "Projects", "Services", "Contact"];

export const LANG_COLORS = {
  Python: ["Py", "#3776ab", "#fff"],
  JavaScript: ["JS", "#f7df1e", "#111"],
  HTML: ["5", "#e34f26", "#fff"],
  CSS: ["3", "#1572b6", "#fff"],
  SQL: ["DB", "#2f7bff", "#fff"],
};
