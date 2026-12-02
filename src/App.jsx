// export default App;

import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Terminal,
  BriefcaseBusiness,
  GraduationCap,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Globe,
  Layers,
} from "lucide-react";
const profile = {
  name: "Rajendra Lokhande",
  firstName: "Rajendra",
  role: "MERN Stack Developer",
  location: "Indore, India",
  email: "lorajendra856@gmail.com",
  phone: "6261968446",
  github: "https://github.com/Rajendra-072",
  linkedin: "https://www.linkedin.com/in/rajendra-lokhande-88b08b352/",
  leetcode: "https://leetcode.com/",
};

const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

const skills = [
  {
    title: "Frontend Development",
    icon: Code2,
    description: "Building responsive and interactive interfaces.",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Creating APIs and server-side applications.",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "Authentication"],
  },
  {
    title: "Database & Storage",
    icon: Database,
    description: "Managing application data and database systems.",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
  },
  {
    title: "Tools & Technologies",
    icon: Terminal,
    description: "Tools used in development and deployment.",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "AWS"],
  },
  {
    title: "AI Integration",
    icon: Sparkles,
    description: "Connecting AI capabilities with web applications.",
    items: [
      "AI Model Integration",
      "OpenRouter API",
      "Python Service Integration",
      "Prompt Engineering",
    ],
  },
  {
    title: "Core Computer Science",
    icon: Layers,
    description: "Fundamentals for building reliable software.",
    items: ["OOP", "DBMS", "Computer Networks", "DSA", "System Design"],
  },
];

const projects = [
  {
    number: "01",
    name: "AI Interview Platform",
    category: "AI · Full Stack",
    description:
      "An AI-powered interview preparation platform that helps candidates practice interviews through personalized questions, resume analysis, performance evaluation and scoring.",
    tech: ["React", "Node.js", "MongoDB", "Firebase", "OpenRouter", "Razorpay"],
    github: "https://github.com/Rajendra-072/AI-Interrview-platform",
    live: "https://ai-interrview-platform.onrender.com",
    icon: "✦",
    featured: true,
  },
  {
    number: "02",
    name: "Gym Management SaaS",
    category: "SaaS · Full Stack",
    description:
      "A multi-gym management system with Admin and Receptionist roles, gym member management, attendance tracking, status management and dashboard analytics.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Rajendra-072/Gym-management-saas",
    live: "",
    icon: "◈",
  },
  {
    number: "03",
    name: "BookStore",
    category: "E-commerce · Full Stack",
    description:
      "An online bookstore application with user authentication, book management, CRUD operations, shopping cart functionality and responsive UI.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Rajendra-072/Book-store",
    live: "https://my-books-collection.netlify.app",
    icon: "▤",
  },
  {
    number: "04",
    name: "QuickGrocery",
    category: "E-commerce · Web Application",
    description:
      "A grocery shopping web application designed to make browsing and purchasing daily essentials convenient through a clean shopping experience.",
    tech: ["React", "JavaScript", "CSS", "Web Development"],
    github: "https://github.com/Rajendra-072/QuickGrocery",
    live: "https://quickgroceries.netlify.app",
    icon: "🛒",
  },
  {
    number: "05",
    name: "Rental Platform",
    category: "Full Stack · Platform",
    description:
      "A rental-focused web platform designed to connect users with rental listings and provide an organized digital experience for browsing properties or rental options.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Rajendra-072/Rental-platform",
    live: "",
    icon: "⌂",
  },
  {
    number: "06",
    name: "Chat Application",
    category: "Real-time · Full Stack",
    description:
      "A chat application project focused on real-time communication and interactive messaging experiences.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Rajendra-072/Chat-Application",
    live: "",
    icon: "◌",
  },
];

const experience = [
  {
    role: "MERN Stack Developer Intern",
    company: "Detagenix Pvt. Ltd.",
    location: "Indore, Madhya Pradesh · On-site",
    duration: "September 2026 – Present",
    points: [
      "Developing full-stack applications using MongoDB, Express.js, React.js and Node.js.",
      "Building and integrating REST APIs with backend business logic.",
      "Contributing to CRM-HRM development, including lead management and employee-related functionalities.",
      "Integrating Python-based AI services with Node.js APIs for AI-powered Lead Generation and Conversation Intelligence.",
      "Working on API testing, debugging and application integration.",
      "Contributing to application deployment and AWS-related activities.",
    ],
  },
  {
    role: "Backend Development Intern",
    company: "CodSoft",
    location: "Virtual Internship",
    duration: "July 2026 – August 2026",
    points: [
      "Worked on backend development tasks and practical programming assignments.",
      "Practiced server-side development and application logic.",
      "Improved understanding of backend development workflows.",
    ],
  },
];

const education = {
  degree: "Bachelor of Technology",
  branch: "Computer Science & Engineering",
  college: "IES University, Bhopal",
  duration: "2022 – 2026",
  cgpa: "8.07",
};

function SectionHeading({ label, title, highlight, description }) {
  return (
    <div className="mb-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-violet-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title} <span className="text-violet-400">{highlight}</span>
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const year = new Date().getFullYear();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(
              entry.target.id.charAt(0).toUpperCase() +
                entry.target.id.slice(1),
            );
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll("section[id]").forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b14] text-slate-100">
      <div className="pointer-events-none fixed -left-40 -top-40 -z-0 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />
      <div className="pointer-events-none fixed -right-40 top-[35%] -z-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-10">
          <a
            href="#home"
            onClick={closeMenu}
            className="text-2xl font-black tracking-tight text-white"
          >
            Rajendra<span className="text-violet-400">.</span>
          </a>

          <div
            className={`${
              menuOpen ? "flex" : "hidden"
            } absolute left-0 top-[76px] w-full flex-col gap-2 border-b border-white/10 bg-[#0b0f1a] p-6 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            {navItems.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className={`text-sm transition ${
                  activeSection === item
                    ? "text-violet-400"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="rounded-lg border border-violet-400/50 px-4 py-2 text-center text-sm text-white transition hover:bg-violet-500/15"
            >
              Let's Talk ↗
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <main className="relative z-10">
        {/* HERO */}
        <section
          id="home"
          className="flex min-h-screen items-center px-5 pb-16 pt-32 md:px-10"
        >
          <div className="mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-[1.2fr_0.8fr]">
            <div className="reveal">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Open to Software Development Opportunities
              </div>

              <p className="mb-4 font-mono text-sm text-violet-400">
                HELLO, I'M
              </p>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                Rajendra
                <span className="block bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Lokhande.
                </span>
              </h1>

              <h2 className="mt-7 text-xl font-semibold text-slate-300 sm:text-2xl">
                MERN Stack Developer
                <span className="text-violet-400"> | </span>
                Backend Developer
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                I build modern web applications, scalable backend APIs and
                AI-powered solutions. I enjoy solving real-world problems
                through clean code, practical engineering and continuous
                learning.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-1 hover:shadow-violet-500/40"
                >
                  Explore Projects
                  <ArrowUpRight
                    size={18}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-violet-400"
                >
                  <Mail size={17} />
                  Contact Me
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-slate-400">
                {/* <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="transition hover:text-violet-400"
                >
                  <Github size={21} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="transition hover:text-violet-400"
                >
                  <Linkedin size={21} />
                </a> */}

                <a
                  href="https://github.com/Rajendra-072"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold hover:text-cyan-400"
                >
                  <span className="font-semibold text-sm">GitHub ↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/rajendra-lokhande-88b08b352/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold hover:text-cyan-400"
                >
                  <span className="font-semibold text-sm">LinkedIn ↗</span>
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Email"
                  className="transition hover:text-violet-400"
                >
                  <Mail size={21} />
                </a>
                <span className="h-5 w-px bg-white/15" />
                <span className="flex items-center gap-2 text-xs">
                  <MapPin size={15} className="text-violet-400" />
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="reveal flex justify-center">
              <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[390px] sm:w-[390px]">
                <div className="absolute inset-4 animate-[spin_25s_linear_infinite] rounded-full border border-violet-400/30 border-dashed" />
                <div className="absolute inset-12 animate-[spin_18s_linear_infinite_reverse] rounded-full border border-blue-400/30" />

                <div className="absolute left-8 top-16 h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_25px_#a78bfa]" />
                <div className="absolute bottom-16 right-5 h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_#60a5fa]" />

                <div className="animate-[float_5s_ease-in-out_infinite] rounded-3xl border border-violet-400/30 bg-gradient-to-br from-[#1b2440] to-[#101522] p-8 text-center shadow-2xl shadow-violet-900/30">
                  <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-violet-400 p-1 shadow-xl shadow-violet-500/30">
                    <img
                      src="/my-img.jpeg"
                      alt="Rajendra Lokhande"
                      className="h-full w-full rounded-full object-cover object-center"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">
                    Rajendra Lokhande
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    Building Digital Experiences
                  </p>
                  <div className="mt-5 flex justify-center gap-2">
                    {["React", "Node", "MongoDB"].map(item => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-violet-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* <div className="absolute -right-2 top-10 rounded-xl border border-white/10 bg-[#151c2b] px-4 py-3 font-mono text-xs text-violet-300 shadow-xl sm:-right-8">
                  {"<MERN />"}
                </div>

                <div className="absolute -bottom-1 left-0 rounded-xl border border-white/10 bg-[#151c2b] px-4 py-3 font-mono text-xs text-blue-300 shadow-xl sm:-left-8">
                  {"{ Backend Developer }"}
                </div> */}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-5 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="01 / About Me"
              title="More than just"
              highlight="writing code."
              description="A little introduction about my journey, interests and approach to software development."
            />

            <div className="grid gap-12 md:grid-cols-2">
              <div className="reveal space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
                <p>
                  I'm <strong className="text-white">Rajendra Lokhande</strong>,
                  a Computer Science graduate from IES University, Bhopal, with
                  a CGPA of 8.07. I am a MERN Stack Developer based in Indore,
                  India.
                </p>

                <p>
                  My main interest is backend development. I enjoy creating REST
                  APIs, designing database structures, implementing
                  authentication and developing complete web applications using
                  the MERN stack.
                </p>

                <p>
                  During my internship at Detagenix, I have been working on
                  real-world CRM-HRM systems, AI service integration and backend
                  development using Node.js and Express.js.
                </p>

                <p>
                  My goal is to become a skilled Software Engineer who can build
                  reliable, maintainable and useful digital products.
                </p>
              </div>

              <div className="reveal grid grid-cols-2 gap-4">
                {[
                  ["8.07", "B.Tech CGPA"],
                  ["6+", "Projects"],
                  ["MERN", "Primary Stack"],
                  ["2026", "Graduation"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-2 hover:border-violet-400/40 hover:bg-violet-500/5"
                  >
                    <h3 className="text-3xl font-black text-violet-400 sm:text-4xl">
                      {value}
                    </h3>
                    <p className="mt-3 text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="border-y border-white/5 bg-white/[0.015] px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="02 / My Toolkit"
              title="Technologies I"
              highlight="work with."
              description="My technical toolkit for building frontend interfaces, backend services, databases and AI-powered applications."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map(skill => {
                const SkillIcon = skill.icon;

                return (
                  <div
                    key={skill.title}
                    className="reveal group rounded-2xl border border-white/10 bg-[#101522] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-900/10"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500 group-hover:text-white">
                      <SkillIcon size={23} />
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {skill.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      {skill.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {skill.items.map(item => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-slate-300 transition hover:border-violet-400/40 hover:text-violet-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="px-5 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="03 / Career Journey"
              title="Professional"
              highlight="experience."
              description="My practical experience and contributions to software development."
            />

            <div className="space-y-6">
              {experience.map(job => (
                <div
                  key={job.company}
                  className="reveal relative overflow-hidden rounded-2xl border border-white/10 bg-[#101522] p-6 sm:p-9"
                >
                  <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-violet-500 to-blue-500" />

                  <div className="flex flex-wrap justify-between gap-5">
                    <div>
                      <p className="mb-3 flex items-center gap-2 text-xs text-violet-400">
                        <BriefcaseBusiness size={15} />
                        {job.company}
                      </p>

                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {job.role}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                        <MapPin size={14} />
                        {job.location}
                      </p>
                    </div>

                    <span className="h-fit rounded-lg border border-violet-400/20 bg-violet-400/5 px-4 py-2 font-mono text-xs text-violet-300">
                      {job.duration}
                    </span>
                  </div>

                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {job.points.map(point => (
                      <li
                        key={point}
                        className="flex gap-3 text-xs leading-7 text-slate-400 sm:text-sm"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-violet-400"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="border-y border-white/5 bg-white/[0.015] px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="04 / Selected Work"
              title="Things I've"
              highlight="built."
              description="A collection of projects that showcase my experience with full-stack development, backend engineering, SaaS platforms and AI integrations."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {projects.map(project => (
                <article
                  key={project.name}
                  className={`reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101522] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-900/10 sm:p-8 ${
                    project.featured ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-500/10 blur-[70px] transition group-hover:bg-violet-500/20" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-600">
                      {project.number} / PROJECT
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-2xl text-violet-300">
                      {project.icon}
                    </span>
                  </div>

                  <div className="relative mt-7">
                    <p className="font-mono text-xs text-violet-400">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-white transition group-hover:text-violet-300">
                      {project.name}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative mt-7 flex flex-wrap gap-2">
                    {project.tech.map(tech => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/[0.05] px-3 py-2 font-mono text-[10px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-auto flex flex-wrap gap-5 border-t border-white/10 pt-6 mt-8">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-violet-400"
                    >
                      <span className="text-sm font-semibold">GitHub ↗</span>
                      Source Code
                      <ArrowUpRight size={14} />
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-violet-400 transition hover:text-white"
                      >
                        <Globe size={16} />
                        Live Demo
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-6 py-3 text-sm text-white transition hover:border-violet-400 hover:bg-violet-500/10"
              >
                <span className="text-sm font-semibold">GitHub ↗</span>
                Explore More on GitHub
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="px-5 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="05 / Education"
              title="Academic"
              highlight="background."
            />

            <div className="reveal flex flex-col justify-between gap-7 rounded-2xl border border-white/10 bg-[#101522] p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <GraduationCap size={28} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-sm text-violet-400">
                    {education.branch}
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    {education.college}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    {education.duration}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-violet-400/20 bg-violet-400/5 px-7 py-5 text-center">
                <p className="text-3xl font-black text-violet-400">
                  {education.cgpa}
                </p>
                <p className="mt-2 text-xs text-slate-400">CGPA</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-5 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="reveal relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-[#171d32] to-[#0e1421] px-6 py-16 text-center sm:px-12">
              <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[100px]" />

              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400">
                  06 / Get In Touch
                </p>

                <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
                  Let's build something
                  <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                    meaningful together.
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-slate-400">
                  I'm interested in Software Engineering, MERN Stack and Backend
                  Developer opportunities. Have an opportunity or want to
                  collaborate? Let's connect.
                </p>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-1 hover:shadow-violet-500/40"
                >
                  <Mail size={18} />
                  Send Me an Email
                  <ArrowUpRight size={17} />
                </a>

                <div className="mt-12 flex flex-wrap justify-center gap-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300 transition hover:border-violet-400/40"
                  >
                    <Mail size={15} className="text-violet-400" />
                    {profile.email}
                  </a>

                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300 transition hover:border-violet-400/40"
                  >
                    <Phone size={15} className="text-violet-400" />
                    {profile.phone}
                  </a>

                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
                    <MapPin size={15} className="text-violet-400" />
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div>
            <a href="#home" className="text-xl font-black text-white">
              Rajendra<span className="text-violet-400">.</span>
            </a>
            <p className="mt-2 text-xs text-slate-500">
              © {year} Rajendra Lokhande. Built with React.
            </p>
          </div>

          <div className="flex items-center gap-5">
            {[
              {
                href: profile.github,
                label: "GitHub",
              },
              {
                href: profile.linkedin,
                label: "LinkedIn",
              },
              {
                href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
                icon: Mail,
                label: "Email",
              },
            ].map(social => {
              const SocialIcon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  {SocialIcon ? <SocialIcon size={18} /> : null}
                  <span className="text-sm font-semibold">
                    {social.label} ↗
                  </span>
                </a>
              );
            })}
          </div>

          <a
            href="#home"
            className="text-xs text-slate-500 transition hover:text-violet-400"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* GLOBAL ANIMATIONS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        section[id] .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .8s ease, transform .8s ease;
        }

        section[id].visible .reveal,
        section[id] .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          section[id] .reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
