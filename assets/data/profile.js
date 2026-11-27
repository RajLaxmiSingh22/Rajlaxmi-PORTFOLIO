// Update this file to change portfolio content.

export const profile = {
  name: "Rajlaxmi Singh",
  handle: "rajlaxmi",
  role: "Backend Software Engineer",
  stackLine: "Node.js · Express.js · PostgreSQL · Redis",
  location: "Chandigarh, India",
  status: "Open to Backend / Full-Stack roles",
  email: "rajlaxmi.rm2@gmail.com",
  phone: "+91-73090-41028",                    // shown ONLY on resume page, not landing (privacy)
  links: {
    github: "https://github.com/RajLaxmiSingh22",
    githubOld: "https://github.com/rmhere55",
    linkedin: "https://www.linkedin.com/in/raj-laxmi-singh-4965b7232",
    x: "https://twitter.com/rm_here55",
    behance: "https://www.behance.net/rajlaxmisingh1",
  },
  summary:
    "Backend Software Engineer (Node.js, Express.js, PostgreSQL, MongoDB) who builds scalable REST APIs, secure authentication, " +
    "real-time features and reliable payment flows using caching, webhooks, background jobs and DB transactions.",

  stats: [ // shown as terminal "metrics" in About
    { value: "35%", label: "faster queries via MongoDB aggregation pipelines" },
    { value: "25%", label: "less DB load with a Redis caching layer" },
    { value: "<100ms", label: "real-time updates after moving polling → Socket.io" },
    { value: "50+", label: "students trained in the MERN stack" },
  ],

  experience: [
    {
      title: "Backend Engineering Intern",
      company: "Shivaay (7xGrowth)",
      place: "Panchkula, India",
      period: "Jul 2025 – Feb 2026",
      points: [
        "Built Brands, Stores and Users modules in a production Node.js/Express codebase using RESTful API design.",
        "Implemented JWT auth and RBAC with Passport.js, enforcing least-privilege access on all sensitive routes.",
        "Designed MongoDB aggregation pipelines for cart, likes and category filters, cutting query time by 35%.",
        "Replaced legacy polling with Socket.io WebSockets, delivering sub-100ms real-time updates with fewer requests.",
        "Added a Redis caching layer on high-traffic, read-heavy API endpoints, reducing average database load by 25%.",
        "Modeled relational data with PostgreSQL and Sequelize ORM, using transactions for multi-step operations.",
        "Built email notification workflows with Nodemailer and secure media uploads to AWS S3.",
      ],
      tags: ["Node.js", "Express", "MongoDB", "Redis", "Socket.io", "AWS S3", "Passport.js"],
    },
    {
      title: "MERN Stack Trainer (Freelance)",
      company: "Prernagati & Technology",
      place: "Mohali, India",
      period: "Dec 2024 – Jun 2025",
      points: ["Trained 50+ students in the MERN stack, mentoring on REST API design, database modeling and DSA."],
      tags: ["MERN", "Mentoring", "DSA"],
    },
  ],

  projects: [
    {
      name: "FitConsole",
      tagline: "Gym management & AI diet platform",
      year: 2026,
      featured: true,
      problem: "Gym owners write diet plans by hand and lose track of payments and members.",
      highlights: [
        "Built Owner, Trainer and Client workspaces for memberships, payments, attendance, diet plans and chat.",
        "Designed an MVC REST API with Joi, Argon2, RBAC, object-level authorization, CSRF tokens and rate limits.",
        "Integrated Cashfree with signed webhooks, DB transactions and daily reconciliation, so no payment is lost.",
        "Built scheduled jobs that expire memberships and email renewal reminders 7 days and 1 day ahead.",
        "Used Google Gemini to draft diet plans that are schema-validated and trainer-approved before release.",
        "Added owner analytics and XLSX exports (payments, GST, dues) with ExcelJS, plus versioned SQL migrations.",
        "Set up GitHub Actions CI/CD to run Jest tests on each push and auto-deploy to Vercel.",
      ],
      stack: ["React 19", "Node.js", "Express 5", "PostgreSQL (Neon)", "Sequelize", "Cashfree", "Gemini API", "ExcelJS", "GitHub Actions", "Vercel"],
      live: "https://fitconsole.vercel.app",
      repo: "",
    },
    {
      name: "Expense Tracker",
      tagline: "Expense management app",
      highlights: [
        "Built a JWT-secured expense API with filters, pagination, a premium leaderboard and CSV export.",
        "Implemented password reset with one-time links that expire after 1 hour, sent via Nodemailer.",
      ],
      stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Cloudinary", "Nodemailer"],
      repo: "https://github.com/RajLaxmiSingh22/Expense-tracker",
    },
    {
      name: "Task Tracker",
      tagline: "Task management app",
      stack: ["JavaScript"],
      repo: "https://github.com/RajLaxmiSingh22/Task-Tracker",
    },
    {
      name: "E-commerce (Final Destination)",
      tagline: "E-commerce application",
      stack: ["JavaScript"],
      repo: "https://github.com/RajLaxmiSingh22/ecom-finaldestination",
    },
  ],

  skills: {
    "Languages": ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
    "Backend": ["Node.js", "Express.js", "RESTful APIs", "WebSockets (Socket.io)", "Joi", "Job Scheduler (Cron)", "Jest"],
    "Frontend": ["React.js", "Vite", "Tailwind CSS", "Bootstrap"],
    "Databases & ORM": ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Sequelize ORM", "Mongoose"],
    "Auth & Security": ["JWT", "Argon2", "bcrypt", "Passport.js", "RBAC", "CSRF Protection", "Rate Limiting"],
    "System Design": ["Caching", "Idempotency", "Webhooks", "Background Jobs", "DB Transactions", "Migrations"],
    "Cloud & Tools": ["AWS EC2", "AWS S3", "Docker", "Git", "GitHub Actions (CI/CD)", "Postman", "Vercel", "Cashfree", "Gemini API", "ExcelJS"],
  },

  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Kurukshetra University, Haryana",
    period: "2020 – 2023",
    cgpa: "8.5 / 10",
    achievements: ["1st Place – Startup, University IT Fest", "2nd Place – Best Model, University IT Fest"],
  },
};
