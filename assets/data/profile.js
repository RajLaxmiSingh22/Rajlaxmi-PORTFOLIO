// Update this file to change portfolio content.

export const profile = {
  name: "Rajlaxmi Singh",
  handle: "rajlaxmi",
  role: "Backend Software Engineer",
  stackLine: "Node.js · Express.js · PostgreSQL · MongoDB · React",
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
    "Backend engineer who builds scalable REST APIs, secure auth and real-time features. " +
    "I care about the boring-but-critical stuff: caching, idempotent payments, background jobs and DB transactions.",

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
      period: "Aug 2025 – Feb 2026",
      points: [
        "Built scalable backend modules for Brands, Stores and Users in a production Node.js/Express codebase, with Nodemailer email workflows and AWS S3 media uploads.",
        "Implemented JWT auth + RBAC with Passport.js, protecting every sensitive route with least-privilege access.",
        "Designed MongoDB aggregation pipelines for cart, filters and recommendations, cutting query time by 35%.",
        "Replaced legacy polling with Socket.io WebSockets for sub-100ms real-time updates.",
        "Added a Redis cache on high-traffic read endpoints, reducing average DB load by 25%.",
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
        "Separate Owner, Trainer and Client workspaces: memberships, pricing, payments, attendance, diet plans, messaging and reports.",
        "Layered MVC REST API with Joi validation, Argon2, RBAC and object-level authorization (trainers see only their clients).",
        "httpOnly cookie tokens, CSRF protection and rate limiting.",
        "Cashfree payments with server-side verification, signed webhooks, DB transactions and a daily reconciliation job, so no payment is lost if a member closes the tab mid-checkout.",
        "Google Gemini drafts course-specific diet plans; trainers approve them before clients see them.",
      ],
      stack: ["React 19", "Node.js", "Express 5", "PostgreSQL", "Sequelize", "Cashfree", "Gemini API", "Vercel"],
      live: "https://fitconsole.vercel.app",
      repo: "",
    },
    {
      name: "Expense Tracker",
      tagline: "Premium expense management app",
      highlights: [
        "REST API with JWT + bcrypt for expense CRUD, pagination and category/date filters.",
        "Premium features: top-10 spending leaderboard and CSV export to Cloudinary with download history.",
        "Secure password reset via Nodemailer with one-time links that expire after 1 hour.",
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
    "Backend": ["Node.js", "Express.js", "REST APIs", "Socket.io", "Joi", "node-cron"],
    "Frontend": ["React.js", "Vite", "Tailwind CSS", "Bootstrap"],
    "Databases": ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Sequelize", "Mongoose"],
    "Auth & Security": ["JWT", "Argon2", "bcrypt", "Passport.js", "RBAC", "CSRF", "Rate Limiting"],
    "System Design": ["Caching", "Idempotency", "Webhooks", "Background Jobs", "DB Transactions", "Migrations"],
    "Cloud & Tools": ["AWS EC2", "AWS S3", "Git", "Postman", "Vercel", "Cashfree", "Gemini API", "ExcelJS"],
  },

  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Kurukshetra University, Haryana",
    period: "2020 – 2023",
    cgpa: "8.5 / 10",
    achievements: ["1st Place – Startup, University IT Fest", "2nd Place – Best Model, University IT Fest"],
  },
};
