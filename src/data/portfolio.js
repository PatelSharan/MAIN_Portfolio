// ─────────────────────────────────────────────────────────────
//  Edit everything about your portfolio from this one file.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sharan",
  role: "MERN Stack Developer",
  tagline:
    "I build fast, scalable and user-friendly web applications with MongoDB, Express, React and Node.js.",
  location: "India",
  email: "sharan.patel.mail@gmail.com",
  resumeUrl: "/resume.pdf", // put your resume PDF in /public and use "/resume.pdf"
  socials: {
    github: "https://github.com/PatelSharan",
    linkedin: "https://www.linkedin.com/in/sharan-patel-78b97641b/",
    twitter: "",
  },
  availableForWork: true,
}

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export const about = {
  paragraphs: [
    "I'm a Full Stack Developer specialising in the MERN stack. I enjoy turning ideas into clean, production-ready products, from designing REST APIs and database schemas to building responsive, pixel-perfect interfaces.",
    "Currently I work at Greensepal, where I build and maintain full-stack features end to end. I care about readable code, good performance and shipping things that people actually enjoy using.",
  ],
  stats: [
    { value: "2+", label: "Years building for the web" },
    { value: "15+", label: "Projects delivered" },
    { value: "4", label: "Core technologies mastered" },
  ],
}

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript (ES6+)", "TypeScript", "Redux Toolkit", "Tailwind CSS", "HTML5 & CSS3", "Next.js"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Socket.io", "Mongoose"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MongoDB Atlas", "Aggregation Pipelines", "MySQL", "Redis"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git & GitHub", "Postman", "Docker", "AWS (EC2 / S3)", "Vercel", "VS Code"],
  },
]

export const experience = [
  {
    company: "Greensepal",
    role: "Full Stack Developer",
    period: "August 2024 – Present",
    current: true,
    points: [
      "Develop and maintain full-stack web applications using MongoDB, Express.js, React and Node.js.",
      "Design and build secure RESTful APIs with authentication, role-based access and validation.",
      "Create responsive, reusable React components and keep UI consistent across the product.",
      "Optimise database queries and API performance, and collaborate with the team through code reviews.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
]

export const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with product catalogue, cart, secure checkout, order tracking and an admin dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
  },
  {
    title: "Real-Time Chat App",
    description:
      "One-to-one and group messaging with typing indicators, online status and media sharing powered by WebSockets.",
    tech: ["React", "Socket.io", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management Dashboard",
    description:
      "Kanban-style project manager with drag-and-drop boards, team roles, JWT authentication and activity history.",
    tech: ["React", "Redux Toolkit", "Express", "MongoDB"],
    github: "#",
    live: "#",
  },
  {
    title: "Blog CMS",
    description:
      "A content management system with a rich-text editor, image uploads, categories, comments and SEO-friendly pages.",
    tech: ["Next.js", "Node.js", "MongoDB", "Cloudinary"],
    github: "#",
    live: "#",
  },
]
