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

// Antilibrary: books owned and not yet read. year is left out where unsure.
// While it is empty, the Books page shows one plain shelf.
export const antilibrary = [
  { title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", year: 1880, genre: "novel" },
  { title: "Kafka on the Shore", author: "Haruki Murakami", year: 2002, genre: "novel" },
  { title: "Haroun and the Sea of Stories", author: "Salman Rushdie", year: 1990, genre: "novel" },
  { title: "Letters to Milena", author: "Franz Kafka", year: 1952, genre: "letters" },
  { title: "A Man Called Ove", author: "Fredrik Backman", year: 2012, genre: "novel" },
  { title: "Sea of Poppies", author: "Amitav Ghosh", year: 2008, genre: "novel" },
  { title: "On Earth We’re Briefly Gorgeous", author: "Ocean Vuong", year: 2019, genre: "novel" },
  { title: "Notes from Underground", author: "Fyodor Dostoevsky", year: 1864, genre: "novella" },
  { title: "The Prophet", author: "Kahlil Gibran", year: 1923, genre: "poetry" },
  { title: "Deewar Mein Ek Khidki Rehti Thi", author: "Vinod Kumar Shukla", year: 1997, genre: "novel" },
  { title: "Ve Din", author: "Nirmal Verma", year: 1964, genre: "novel" },
  { title: "Duniya Jise Kehte Hain", author: "Nida Fazli", genre: "poetry" },
  { title: "Usne Kaha Tha", author: "Chandradhar Sharma Guleri", year: 1915, genre: "story" },
  { title: "Saaye Mein Dhoop", author: "Dushyant Kumar", year: 1975, genre: "poetry" },
  { title: "Maansarovar", author: "Premchand", year: 1936, genre: "stories" },
  { title: "Musafir", author: "Bashir Badr", genre: "poetry" },
  { title: "The Argumentative Indian", author: "Amartya Sen", year: 2005, genre: "essays" },
  { title: "An Outline of Philosophy", author: "Bertrand Russell", year: 1927, genre: "philosophy" },
  { title: "The White Tiger", author: "Aravind Adiga", year: 2008, genre: "novel" },
  { title: "All the Light We Cannot See", author: "Anthony Doerr", year: 2014, genre: "novel" },
];

export const books = [
  { title: "The Gene", author: "Siddhartha Mukherjee", year: 2016, genre: "science" },
  { title: "The God of Small Things", author: "Arundhati Roy", year: 1997, genre: "novel" },
  { title: "Norwegian Wood", author: "Haruki Murakami", year: 1987, genre: "novel" },
  { title: "Midnight’s Children", author: "Salman Rushdie", year: 1981, genre: "novel" },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", year: 1866, genre: "novel" },
  { title: "Sapiens", author: "Yuval Noah Harari", year: 2011, genre: "history" },
  { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", year: 1967, genre: "novel" },
  { title: "Gandhi: The Years That Changed the World, 1914-1948", author: "Ramachandra Guha", year: 2018, genre: "biography" },
  { title: "The Emperor of All Maladies", author: "Siddhartha Mukherjee", year: 2010, genre: "science" },
  { title: "India After Gandhi", author: "Ramachandra Guha", year: 2007, genre: "history" },
  { title: "The Hitchhiker’s Guide to the Galaxy", author: "Douglas Adams", year: 1979, genre: "sci-fi" },
  { title: "The Small Town Sea", author: "Anees Salim", year: 2017, genre: "novel" },
  { title: "Masala Lab", author: "Krish Ashok", year: 2020, genre: "food science" },
  { title: "City of Djinns", author: "William Dalrymple", year: 1993, genre: "travel" },
  { title: "1984", author: "George Orwell", year: 1949, genre: "novel" },
  { title: "Tuesdays with Morrie", author: "Mitch Albom", year: 1997, genre: "memoir" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "novel" },
  { title: "The Kite Runner", author: "Khaled Hosseini", year: 2003, genre: "novel" },
  { title: "Tarkash", author: "Javed Akhtar", year: 1995, genre: "poetry" },
  { title: "Gunahon Ka Devta", author: "Dharamvir Bharati", year: 1949, genre: "novel" },
  { title: "The Fault in Our Stars", author: "John Green", year: 2012, genre: "novel" },
  { title: "A Town Called Dehra", author: "Ruskin Bond", year: 2008, genre: "essays" },
  { title: "If on a Winter’s Night a Traveller", author: "Italo Calvino", year: 1979, genre: "novel" },
  { title: "Ishq Mein Shahar Hona", author: "Ravish Kumar", year: 2015, genre: "stories" },
  { title: "Exit West", author: "Mohsin Hamid", year: 2017, genre: "novel" },
];
