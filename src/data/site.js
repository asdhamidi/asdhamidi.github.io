// Site content in one place. Pages read from here; nothing else hard-codes copy lists.

// Project case-study pages (/work/:slug) are built but switched off.
// Flip this to true, and give a project a `caseStudy`, to turn them on.
export const PROJECT_PAGES_ENABLED = false;

export const links = {
  mail: "mailto:asad.hamidi119@gmail.com",
  github: "https://github.com/asdhamidi",
  linkedin: "https://www.linkedin.com/in/asadullah-hamidi/",
  lichess: "https://lichess.org/@/UranKhatola",
  substack: "https://thewrongturn.substack.com/",
};

// Roles, newest first. Shown at the top of the Work chapter.
export const experience = [
  {
    company: "Incubyte",
    role: "Data Craftsperson",
    place: "Remote",
    from: "Oct 2026",
    to: "now",
  },
  {
    company: "Deloitte USI",
    role: "Associate Data Engineer",
    place: "Hyderabad",
    from: "Nov 2023",
    to: "Oct 2026",
  },
];

export const projects = [
  {
    slug: "wingwatch",
    name: "WingWatch",
    topic: "air traffic analytics",
    description:
      "An aviation monitoring system delivering analytical insights into air traffic, flight phases, emergencies, and trends.",
    stack: ["airflow", "dbt", "postgresql", "minio", "docker", "grafana", "opensky api"],
    repo: "https://github.com/asdhamidi/WingWatch",
    caseStudy: null,
  },
  {
    slug: "logweave",
    name: "LogWeave",
    topic: "home-network telemetry",
    description:
      "A home-network observability pipeline capturing, structuring, and analyzing real-time router telemetry.",
    stack: ["kafka", "rsyslog", "python", "postgresql", "docker", "grafana"],
    repo: "https://github.com/asdhamidi/LogWeave",
    caseStudy: null,
  },
  {
    slug: "hisaab-analytics",
    name: "Hisaab Analytics",
    topic: "medallion pipeline",
    description:
      "A containerized data pipeline that transforms real expense data from a personal web app into structured insights, on a medallion architecture.",
    stack: ["airflow", "pyspark", "postgresql", "minio", "mongodb", "docker", "superset"],
    repo: "https://github.com/asdhamidi/hisaab-pipeline",
    caseStudy: null,
  },
  {
    slug: "hisaab",
    name: "Hisaab",
    topic: "expense web app",
    description:
      "An expense-tracking web app for my flatmates to manage and log our joint expenses, with automatic categorization and budget tracking.",
    stack: ["react", "flask", "mongodb", "github pages", "vercel"],
    repo: "https://github.com/asdhamidi/hisaab",
    live: "https://asdhamidi.github.io/hisaab",
    caseStudy: null,
  },
];

export const books = [
  { title: "The Gene", author: "Siddhartha Mukherjee" },
  { title: "The God of Small Things", author: "Arundhati Roy" },
  { title: "Norwegian Wood", author: "Haruki Murakami" },
  { title: "Midnight's Children", author: "Salman Rushdie" },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky" },
  { title: "Sapiens", author: "Yuval Noah Harari" },
  { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez" },
  { title: "Gandhi: The Years That Changed the World, 1914-1948", author: "Ramachandra Guha" },
  { title: "The Emperor of All Maladies", author: "Siddhartha Mukherjee" },
  { title: "India After Gandhi", author: "Ramachandra Guha" },
  { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams" },
  { title: "The Small Town Sea", author: "Anees Salim" },
  { title: "Masala Lab", author: "Krish Ashok" },
  { title: "City of Djinns", author: "William Dalrymple" },
  { title: "1984", author: "George Orwell" },
  { title: "Tuesdays with Morrie", author: "Mitch Albom" },
  { title: "To Kill a Mockingbird", author: "Harper Lee" },
  { title: "The Kite Runner", author: "Khaled Hosseini" },
  { title: "Tarkash", author: "Javed Akhtar" },
  { title: "Gunahon Ka Devta", author: "Dharamvir Bharati" },
  { title: "The Fault in Our Stars", author: "John Green" },
  { title: "A Town Called Dehra", author: "Ruskin Bond" },
];
