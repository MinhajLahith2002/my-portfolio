export const cvData = {
  name: "MNM.MINHAJ",
  role: "Software Engineer",
  tagline: "Python & TypeScript Developer Tools · APIs · AI-Assisted Development",
  location: "Sri Lanka (UTC+5:30)",
  availability: "Seeking Full-Time Software Engineer / Full Stack Developer Opportunities · Onsite / Hybrid / Remote",
  email: "minhajse2023@gmail.com",
  phone: "+94 77 611 3167",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  summary:
    "Final-year Information Technology undergraduate at SLIIT with 2+ years of software development experience through academic and campus projects, plus 8 months of internship experience. Shipped 5 full-stack projects and built expertise in Python, TypeScript, Node.js, FastAPI, REST APIs, and Git-based developer workflows. Experienced in building automation and API integrations, debugging issues with logs and reproducible tests, and using AI coding tools critically while taking ownership of submitted code.",
  stats: [
    { label: "Enterprise Projects Shipped", value: "5+" },
    { label: "Academic Experience", value: "2+ Years" },
    { label: "ML Fraud Precision", value: "96.4%" },
    { label: "Concurrent Intents Tested", value: "10k+" },
  ],
  education: {
    degree: "Bachelor of Science (Hons) in Information Technology",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    period: "2023 – 2027",
  },
  experience: [
    {
      role: "Software Engineer Intern",
      company: "Gamage Recruiters",
      period: "8 months",
      githubUrl: "https://github.com",
      highlights: [
        "Delivered 5 enterprise-grade full-stack projects, taking features from requirements and database design through implementation, testing, and deployment.",
        "Built REST APIs, integrated third-party services, implemented JWT/RBAC authentication, fixed bugs, and participated in code reviews.",
        "Used AI coding assistants to accelerate development, test generation, and debugging while critically reviewing and owning all shipped code.",
        "Collaborated in a remote Agile team using Git branching workflows and maintained clear technical documentation.",
      ],
    },
    {
      role: "Academic Software Development",
      company: "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "2+ years",
      githubUrl: "https://github.com",
      highlights: [
        "Applied software engineering concepts through academic projects, from requirements and database design to implementation and testing.",
        "Developed full-stack applications and backend services using technologies including React, Next.js, TypeScript, Node.js, Python, and FastAPI.",
      ],
    },
  ],
  projects: [
    {
      title: "AI-Powered Multi-Branch Retail POS & Inventory Management System",
      type: "industry",
      stack: ["React", "Next.js", "Node.js", "Python (FastAPI)", "MongoDB", "OpenAI API"],
      badge: "Enterprise AI",
      links: [
        { label: "GitHub Backend", url: "https://github.com" },
        { label: "GitHub Frontend", url: "https://github.com" },
      ],
      bullets: [
        "Developed REST APIs, schema design, and JWT/RBAC permissions for a multi-tenant platform with automated forecasting workflows.",
        "Integrated an LLM function-calling query layer and validated outputs against database evidence to prevent hallucinated business metrics.",
      ],
    },
    {
      title: "Real-Time Payment Gateway & Behavioral Analytics",
      type: "industry",
      stack: ["TypeScript", "Node.js", "Python (FastAPI)", "SQL"],
      badge: "96.4% Precision",
      links: [
        { label: "GitHub Backend", url: "https://github.com" },
        { label: "GitHub Frontend", url: "https://github.com" },
      ],
      bullets: [
        "Built an event-driven API service with idempotency, retries, webhook fallbacks, and logging to verify transaction integrity across 10,000+ concurrent intents.",
        "Implemented an inline ML fraud-scoring service (FastAPI) achieving 96.4% precision; verified behavior with reproducible test scenarios.",
      ],
    },
    {
      title: "OrbitDrop — NASA Satellite Data Platform",
      type: "personal",
      stack: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
      badge: "Live Demo",
      links: [
        { label: "GitHub", url: "https://github.com" },
        { label: "Live Demo", url: "https://github.com" },
      ],
      bullets: [
        "Built data-ingestion and verification workflows using NASA POWER APIs and FAO-56 calculations; shipped an interactive dashboard and automated dispatch rules.",
      ],
    },
    {
      title: "Smart Campus Operations Hub",
      type: "academic",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "PostgreSQL",
      ],
      badge: "Campus Operations",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/smart_campus_operation",
        },
        {
          label: "Live Demo",
          url: "https://smart-campus-operation-frontend.vercel.app",
        },
      ],
      bullets: [
        "Built a full-stack platform for campus facilities and assets, booking requests, maintenance incidents, and notifications.",
        "Implemented role-based access for students, administrators, and technicians using Spring Security and PostgreSQL.",
      ],
    },
    {
      title: "MediBridge Care — Student Health & Wellness Portal",
      type: "academic",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "PostgreSQL",
        "Socket.IO",
      ],
      badge: "Student Healthcare",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/Student-Health-and-Wellness-Portal",
        },
        {
          label: "Live Demo",
          url: "https://student-health-and-wellness-portal.vercel.app",
        },
      ],
      bullets: [
        "Developed a student health portal for doctor appointments, counseling and mental-health resources, pharmacy services, and prescriptions.",
        "Built role-based experiences for students, doctors, counselors, pharmacists, and administrators, with real-time notifications.",
      ],
    },
    {
      title: "Student Management System",
      type: "personal",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Java 17",
        "Spring Boot",
        "Spring Security",
        "MongoDB",
      ],
      badge: "Student Records",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/student-management-system",
        },
      ],
      bullets: [
        "Built a full-stack student records application with create, view, update, delete, and search functionality.",
        "Added course filtering, bulk deletion, and CSV export using a Next.js frontend and Spring Boot API backed by MongoDB.",
      ],
    },
    {
      title: "Restaurant Profit Prediction — Linear Regression",
      type: "personal",
      stack: ["Python", "NumPy", "Matplotlib"],
      badge: "Machine Learning",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/restaurant-profit-prediction",
        },
      ],
      bullets: [
        "Implemented linear regression cost calculation, gradient computation, and gradient descent to predict restaurant profit from city population.",
        "Visualized the training data and regression fit, then generated profit predictions for candidate cities.",
      ],
    },
    {
      title: "Airline Tweet Sentiment Analysis",
      type: "personal",
      stack: ["Python", "Pandas", "NLTK", "scikit-learn", "TF-IDF"],
      badge: "NLP Classification",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/Sentiment-Analysis-using-NLP",
        },
      ],
      bullets: [
        "Preprocessed airline tweets with tokenization, stop-word removal, and stemming, then transformed text into TF-IDF features.",
        "Compared Random Forest and Multinomial Naive Bayes models to classify positive, neutral, and negative sentiment.",
      ],
    },
    {
      title: "Salary Prediction with Regression Models",
      type: "personal",
      stack: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
      badge: "Polynomial Regression",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/Salary_regression_analysis",
        },
      ],
      bullets: [
        "Compared simple linear regression with degree-2, degree-3, and degree-4 polynomial models to predict salary from position level.",
        "Reported an R² score of 0.997 for the degree-4 model on the training dataset and visualized the model fits.",
      ],
    },
    {
      title: "AI Trip Planner",
      type: "personal",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Convex",
        "Clerk",
        "OpenAI API",
        "Mapbox",
        "Google Places API",
        "Arcjet",
      ],
      badge: "AI Travel Planning",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/ai-trip-planner-web-app",
        },
        {
          label: "Live Demo",
          url: "https://ai-trip-planner-web-app-pi.vercel.app",
        },
      ],
      bullets: [
        "Generates personalized travel itineraries with OpenAI and stores user trips in Convex.",
        "Combines interactive Mapbox maps and Google Places with Clerk authentication and Arcjet rate limiting.",
      ],
    },
    {
      title: "ReTechX — E-Waste Management Platform",
      type: "academic",
      stack: ["React", "Vite", "Tailwind CSS", "React Router", "Axios"],
      badge: "Circular Economy",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/ReTechX",
        },
      ],
      bullets: [
        "Designed an e-waste workflow for scheduling device drop-offs, repairing and recycling electronics, and reselling refurbished devices.",
        "Built marketplace, cart and checkout, order management, and appointment flows for customers, staff, and administrators.",
      ],
    },
    {
      title: "QuickShow — Movie Booking Platform",
      type: "personal",
      stack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Tailwind CSS",
        "Clerk",
        "Stripe",
        "IMDb API",
        "Inngest",
      ],
      badge: "Movie Booking",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/QuickShow",
        },
        {
          label: "Live Demo",
          url: "https://quickshow-hazel-seven.vercel.app",
        },
      ],
      bullets: [
        "Built movie discovery and ticket booking with showtime and seat selection, using IMDb data and Stripe payments.",
        "Integrated Clerk authentication, Cloudinary media management, and event-driven email notifications.",
      ],
    },
    {
      title: "QuickBlog — AI-Assisted Blogging Platform",
      type: "personal",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Express.js",
        "MongoDB",
        "Google Gemini API",
        "ImageKit",
        "Quill",
      ],
      badge: "AI Blogging",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/MinhajLahith2002/QuickBlog",
        },
      ],
      bullets: [
        "Built a blog platform with public article pages and an admin dashboard for creating, publishing, and managing posts.",
        "Added Gemini-assisted blog drafting, rich-text editing, image uploads, and comment moderation.",
      ],
    },
    {
      title: "Breathe — Student Mental Wellness App",
      type: "academic",
      stack: [
        "Expo",
        "React Native",
        "TypeScript",
        "Firebase Authentication",
        "Cloud Firestore",
        "Realtime Database",
        "Firebase AI Logic",
      ],
      badge: "Mobile App",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Viduth04/breathe-app",
        },
        {
          label: "Android APK",
          url: "https://mysliit-my.sharepoint.com/:f:/g/personal/it23845800_my_sliit_lk/IgCRUCoVYWqJQarwitS-dCd9AVart7CxOxNyuIMwDZbUIw8?e=eXuIYC",
        },
      ],
      bullets: [
        "Contributed the student counselling booking and session workflows for a SLIIT student wellness app.",
        "The team-built app includes private mood check-ins, self-help exercises, counsellor access, and role-based experiences using Expo, React Native, and Firebase.",
      ],
    },
    {
      title: "ServiQ — Local Services Marketplace",
      type: "industry",
      stack: [
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Zod",
      ],
      badge: "Industry Project",
      links: [
        {
          label: "Frontend",
          url: "https://github.com/Gamage-Recruters-Team-407/ServiQ-Frontend",
        },
        {
          label: "Backend",
          url: "https://github.com/Gamage-Recruters-Team-407/ServiQ-Backend",
        },
      ],
      bullets: [
        "Developed a local services marketplace with dedicated customer, provider, booking, and admin experiences.",
        "Connected a Next.js frontend to an Express and MongoDB backend, using JWT authentication and Zod validation.",
      ],
    },
    {
      title: "Smart Employee Management System",
      type: "industry",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "React Router",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "PDFKit",
      ],
      badge: "HR Management",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Gamage-Recruters-Team-407/Smart-Employee-Management-System",
        },
        {
          label: "Live Demo",
          url: "https://smart-employee-management-system-fe.vercel.app",
        },
      ],
      bullets: [
        "Built a centralized employee management app covering employee records, attendance, leave requests, payroll, tasks, and performance reviews.",
        "Developed a React and Vite frontend with an Express and MongoDB backend, including authentication and PDF generation.",
      ],
    },
    {
      title: "HealthBridge — Healthcare Management Platform",
      type: "industry",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Java 17",
        "Spring Boot",
        "MongoDB",
        "Spring Security",
        "JWT",
        "WebSockets",
        "iText PDF",
      ],
      badge: "Healthcare Platform",
      links: [
        {
          label: "Frontend",
          url: "https://github.com/Gamage-Recruters-Team-407/Health-bridge-frontend",
        },
        {
          label: "Backend",
          url: "https://github.com/Gamage-Recruters-Team-407/Healthbridge-backend",
        },
      ],
      bullets: [
        "Developed a healthcare platform with workflows for appointments, doctors, patients, medical records, prescriptions, pharmacy, laboratory, emergency services, and payments.",
        "Integrated a Next.js frontend with a Java 17 Spring Boot and MongoDB backend, using JWT security and WebSockets.",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL", "Java"],
    },
    {
      category: "Developer Tools & APIs",
      items: ["REST APIs", "CLI / Scripting", "FastAPI", "Node.js / Express.js", "Webhooks", "Third-Party APIs", "Postman"],
    },
    {
      category: "AI & Automation",
      items: ["Claude Code / Cursor", "OpenAI API", "LLM Function Calling", "Prompt & Test Evaluation"],
    },
    {
      category: "Data & Storage",
      items: ["PostgreSQL", "MongoDB", "MySQL", "Schema Design", "SQL Queries", "Data Integrity"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS / GCP Basics", "Docker Basics", "CI/CD Concepts", "GitHub Actions"],
    },
    {
      category: "Testing & Git",
      items: ["Unit Testing", "Log Debugging", "Reproducible Tests", "Code Reviews", "Git Branching & PRs"],
    },
  ],
  certifications: [
    {
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "Andrew Ng · Coursera (DeepLearning.AI)",
      url: "https://coursera.org",
    },
    {
      title: "Object-Oriented Design",
      issuer: "University of Alberta",
      url: "https://coursera.org",
    },
  ],
};
