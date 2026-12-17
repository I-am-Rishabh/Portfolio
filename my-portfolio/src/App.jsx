import { useState, useEffect } from "react";
import cognizantLogo from "./assets/cognizant-logo.png";

const EMAIL = "rishabhprasad679367@gmail.com";

const LINKS = {
  github: "https://github.com/I-am-Rishabh",
  linkedin: "https://www.linkedin.com/in/rishabhp1/",
  leetcode: "https://leetcode.com/u/rishabhx_x7/",
  email: `mailto:${EMAIL}`,
};

const NAV = [
  { id: "home", label: "Home" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: "1.2+", label: "Years at Cognizant" },
  { value: "3", label: "Live projects" },
  { value: "357", label: "Tests in my supply chain project" },
  { value: "94%", label: "Test coverage on that project" },
];

const featuredProjects = [
  {
    title: "Tax Saving Planner for IT Professionals",
    desc: "Enter your salary breakdown and it compares the old and new tax regimes, then suggests legal ways to save tax. I built it for people in IT, so it also handles RSUs, job switches and offer comparison. Tax rules are stored per year in the database, so a new Budget only needs a data update.",
    highlights: [
      "Rules engine with source and last-verified date per rule",
      "Optimizer for NPS restructuring and flexi-benefit split",
      "RSU/ESPP planner, offer comparison, big-purchase planner",
    ],
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "PDFBox", "React"],
    live: "https://frontend-woad-nu-56.vercel.app/",
    code: "https://github.com/I-am-Rishabh/TaxWise",
  },
  {
    title: "Supply Chain Management Platform",
    desc: "Manages products, warehouses, stock, purchase orders and shipments. Admins, warehouse managers and suppliers each log in and see only their own part of the system.",
    highlights: [
      "Purchase-order state machine with approvals and timeline",
      "Inventory with optimistic locking and smart reordering",
      "357 tests, 94% coverage, Playwright E2E, nightly backups",
    ],
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "Flyway", "React"],
    live: "https://supply-chain-project-nine.vercel.app/",
    code: "https://github.com/I-am-Rishabh/SupplyChainProject",
  },
  {
    title: "Digital Banking System",
    desc: "A banking app where every transfer is recorded as a debit and a credit in a ledger, so balances always add up, even when many transfers happen at once.",
    highlights: [
      "Concurrency-safe, idempotent transfers",
      "Fixed deposits and credit-score-based loans with EMIs",
      "Admin console with an append-only audit log",
    ],
    tags: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Docker", "React"],
    live: "https://vaultbank-demo-api.onrender.com",
    code: "https://github.com/I-am-Rishabh/VaultBank",
  },
];

const otherProjects = [
  {
    title: "Bus Reservation System",
    desc: "Microservices-based bus booking system with separate user, bus and booking services, JWT authentication and a React admin dashboard.",
    tags: ["Spring Boot", "Microservices", "MySQL", "JWT", "React"],
    code: "https://github.com/I-am-Rishabh/BusPort",
  },
  {
    title: "Real-Time Video Calling App",
    desc: "Two users join a room and talk over live video/audio with peer-to-peer WebRTC streaming and a Socket.IO signalling server.",
    tags: ["React", "Node.js", "Socket.IO", "WebRTC"],
    live: "https://oneroomconnect.onrender.com/",
    code: "https://github.com/I-am-Rishabh/oneRoomConnect",
  },
  {
    title: "Live Multi-User Location Tracker",
    desc: "Multiple users share their live location on one map, useful for delivery, fleet management and event coordination.",
    tags: ["Node.js", "Socket.IO", "Leaflet"],
    live: "https://multiusertracker.onrender.com/",
    code: "https://github.com/I-am-Rishabh/MultiUserTracker",
  },
  {
    title: "Document Storing & Sharing (In progress)",
    desc: "Upload, organise and share documents through links with view / edit / download permissions per user.",
    tags: ["React", "Spring Boot", "MongoDB", "Clerk Auth"],
    code: "https://github.com/I-am-Rishabh/Doc-StoringNSharing-website",
  },
];

const workExperiences = [
  {
    company: "Cognizant",
    logo: cognizantLogo,
    roles: [
      { title: "Programmer Analyst", duration: "Sep 2025 – Present" },
      { title: "Programmer Analyst Trainee", duration: "May 2025 – Aug 2025" },
    ],
    description: [
      "Developed scalable backend services using Java 17 and Spring Boot within a microservices architecture.",
      "Implemented REST APIs with Spring Data JPA and robust input validation using Jakarta Validation.",
      "Configured service discovery and load balancing with Eureka Server to improve scalability and availability.",
      "Implemented JWT-based authentication and role-based authorization.",
      "Wrote unit and integration tests with JUnit and Mockito, improving code reliability.",
      "Built responsive React interfaces integrated with RESTful endpoints.",
    ],
    tags: ["Java", "Spring Boot", "Spring REST", "MySQL", "Microservices", "JWT", "JUnit", "Mockito", "React"],
  },
];

const skills = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "SQL"] },
  { group: "Backend", items: ["Spring Boot", "Spring Security", "JPA / Hibernate", "REST APIs", "Microservices", "Node.js"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "React Query"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Flyway"] },
  { group: "Testing & DevOps", items: ["JUnit 5", "Mockito", "Testcontainers", "Playwright", "Docker", "GitHub Actions"] },
  { group: "Cloud", items: ["Oracle Cloud", "Render", "Vercel", "Neon"] },
];

/* ---------- small UI pieces ---------- */

const Icon = {
  arrow: (
    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  external: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </svg>
  ),
  github: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  ),
  code: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  ),
  mail: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4zM4 7l8 6 8-6" />
    </svg>
  ),
};

const SOCIALS = [
  { label: "GitHub", href: LINKS.github, icon: Icon.github },
  { label: "LinkedIn", href: LINKS.linkedin, icon: Icon.linkedin },
  { label: "LeetCode", href: LINKS.leetcode, icon: Icon.code },
  { label: "Email", href: LINKS.email, icon: Icon.mail },
];

const Tag = ({ children }) => (
  <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
    {children}
  </span>
);

const Card = ({ className = "", children, ...rest }) => (
  <div
    className={`rounded-2xl bg-white/[0.03] ring-1 ring-white/10 backdrop-blur-sm hover:ring-emerald-400/40 hover:bg-white/[0.05] transition-all duration-300 ${className}`}
    {...rest}
  >
    {children}
  </div>
);

const SectionTitle = ({ title, sub }) => (
  <div className="mb-12" data-reveal>
    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{title}</h2>
    {sub && <p className="mt-4 text-lg text-slate-400 max-w-2xl">{sub}</p>}
  </div>
);

const SolidBtn = ({ href, onClick, children, external = true }) => {
  const cls =
    "group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-semibold text-sm hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all duration-300";
  return href ? (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>
  ) : (
    <button onClick={onClick} className={cls}>{children}</button>
  );
};

const GhostBtn = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer"
    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ring-1 ring-white/15 text-slate-200 font-medium text-sm hover:ring-emerald-400/60 hover:text-white hover:bg-white/5 transition-all duration-300">
    {children}
  </a>
);

/* ---------- page ---------- */

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = LINKS.email;
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 120;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05070d] text-slate-300 font-sans antialiased selection:bg-emerald-400/30 selection:text-white">
      {/* Background glow + grid */}
      <div className="pointer-events-none fixed inset-0 -z-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-emerald-500/15 blur-[120px]" aria-hidden="true" />

      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#05070d]/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => scrollToSection("home")} className="flex items-center gap-2 text-white font-bold text-lg">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-emerald-400 text-slate-950 text-sm font-extrabold">RP</span>
            Rishabh Prasad
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV.map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors duration-200 ${
                  activeSection === item.id ? "text-emerald-300 bg-emerald-400/10" : "text-slate-400 hover:text-white"
                }`}>
                {item.label}
              </button>
            ))}
            <a href={LINKS.email} className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition-colors">
              Email me
            </a>
          </div>

          <button className="md:hidden text-slate-300 p-1" aria-label="Toggle menu" onClick={() => setMenuOpen((o) => !o)}>
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/5 px-6 py-4 flex flex-col gap-1 bg-[#05070d]/95">
            {NAV.map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)}
                className={`text-left px-3 py-2 rounded-lg ${activeSection === item.id ? "text-emerald-300 bg-emerald-400/10" : "text-slate-300"}`}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main className="relative">
        {/* Hero */}
        <section id="home" className="min-h-screen flex items-center pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <div className="grid lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-3">
                <p className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full bg-emerald-400/10 ring-1 ring-emerald-400/30 text-emerald-300 text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                  Open to new opportunities
                </p>

                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-400 bg-clip-text text-transparent">Rishabh</span>{" "}
                  <span className="inline-block animate-wave origin-[70%_70%]" role="img" aria-label="waving hand">👋</span>
                </h1>

                <p className="mt-6 text-xl md:text-2xl font-semibold text-slate-200">
                  Software Engineer at Cognizant
                </p>
                <p className="mt-4 text-lg text-slate-400 max-w-xl leading-relaxed">
                  I work mostly on the backend with <span className="text-white">Java and Spring Boot</span>, and use React when a project
                  needs a frontend. Outside work I like building full projects end to end, from the database to deployment.
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                  <SolidBtn onClick={() => scrollToSection("projects")}>View Projects {Icon.arrow}</SolidBtn>
                  <GhostBtn href={LINKS.email}>{Icon.mail} Contact Me</GhostBtn>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target={s.label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.label} title={s.label}
                      className="grid place-items-center w-11 h-11 rounded-xl bg-white/[0.04] ring-1 ring-white/10 text-slate-300 hover:text-emerald-300 hover:ring-emerald-400/50 transition-all">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick facts */}
              <div className="lg:col-span-2 hidden md:block">
                <Card className="p-6">
                  <dl className="divide-y divide-white/5">
                    {[
                      ["Role", "Programmer Analyst, Cognizant"],
                      ["Based in", "Bengaluru, India"],
                      ["Experience", "1.2+ years"],
                      ["Main stack", "Java, Spring Boot, PostgreSQL, React"],
                      ["Looking for", "Java backend / full-stack roles"],
                    ].map(([k, v]) => (
                      <div key={k} className="py-3 flex justify-between gap-6">
                        <dt className="text-slate-500 text-sm">{k}</dt>
                        <dd className="text-slate-200 text-sm text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map((s) => (
                <Card key={s.label} className="px-5 py-5">
                  <p className="text-3xl md:text-4xl font-extrabold text-white">
                    <span className="bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">{s.value}</span>
                  </p>
                  <p className="text-sm text-slate-400 mt-1">{s.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="work" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle title="Experience" />
            {workExperiences.map((job) => (
              <Card key={job.company} className="p-8" data-reveal>
                <div className="flex items-start gap-5">
                  <img src={job.logo} alt={`${job.company} logo`} className="w-14 h-14 rounded-xl bg-white/5 ring-1 ring-white/10 p-2 object-contain flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white">{job.company}</h3>
                    <ol className="mt-4 space-y-3 border-l border-white/10 ml-1">
                      {job.roles.map((r, i) => (
                        <li key={r.title} className="relative pl-5">
                          <span className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full ${i === 0 ? "bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" : "bg-slate-600"}`}></span>
                          <p className="text-white font-semibold">{r.title}</p>
                          <p className="text-sm text-slate-500 font-mono">{r.duration}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <ul className="mt-6 grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {job.description.map((point) => (
                    <li key={point} className="flex gap-3 text-slate-300">
                      <span className="text-emerald-400 mt-1">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">{job.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </Card>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle title="Projects" sub="Some things I have built recently. The first three are live, so feel free to try them." />

            <div className="space-y-8">
              {featuredProjects.map((p) => (
                <Card key={p.title} className="p-8 grid md:grid-cols-5 gap-8" data-reveal>
                  <div className="md:col-span-3">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-slate-400 leading-relaxed">{p.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <SolidBtn href={p.live}>Live Demo {Icon.external}</SolidBtn>
                      <GhostBtn href={p.code}>{Icon.github} View Code</GhostBtn>
                    </div>
                  </div>
                  <ul className="md:col-span-2 space-y-3 self-center">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 rounded-xl bg-black/30 ring-1 ring-white/5 px-4 py-3 text-slate-300 text-sm">
                        <span className="text-emerald-400">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            <h3 className="mt-20 mb-8 text-2xl font-bold text-white" data-reveal>Older projects</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {otherProjects.map((p) => (
                <Card key={p.title} className="p-6 flex flex-col" data-reveal>
                  <h4 className="text-lg font-semibold text-white">{p.title}</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                  <div className="mt-5 flex flex-wrap gap-4 text-sm">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-medium">
                        Live Demo {Icon.external}
                      </a>
                    )}
                    <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-medium">
                      {Icon.github} Code
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle title="Skills" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <Card key={s.group} className="p-6" data-reveal>
                  <h3 className="text-lg font-semibold text-white mb-4">{s.group}</h3>
                  <div className="flex flex-wrap gap-2">{s.items.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle title="Contact" sub="I am looking for Java backend or full-stack roles. The quickest way to reach me is email." />
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="p-8 flex flex-col gap-4" data-reveal>
                <p className="text-sm text-slate-500 font-mono">EMAIL</p>
                <a href={LINKS.email} className="text-lg md:text-xl font-semibold text-white hover:text-emerald-300 break-all">{EMAIL}</a>
                <div className="flex flex-wrap gap-3">
                  <SolidBtn href={LINKS.email} external={false}>{Icon.mail} Send Email</SolidBtn>
                  <button onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ring-1 ring-white/15 text-slate-200 font-medium text-sm hover:ring-emerald-400/60 transition-all">
                    {copied ? "Copied ✓" : "Copy email"}
                  </button>
                </div>
                <p className="mt-4 text-sm text-slate-500 font-mono">PROFILES</p>
                <div className="grid grid-cols-3 gap-3">
                  {SOCIALS.filter((s) => s.label !== "Email").map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                      className="flex flex-col items-center gap-2 rounded-xl bg-black/30 ring-1 ring-white/10 py-4 text-slate-300 hover:text-emerald-300 hover:ring-emerald-400/50 transition-all">
                      {s.icon}
                      <span className="text-sm">{s.label}</span>
                    </a>
                  ))}
                </div>
              </Card>

              <Card className="p-8" data-reveal>
                <form action="https://formspree.io/f/xpwjbgrj" method="POST" className="space-y-4">
                  {[
                    { name: "name", type: "text", ph: "Your name" },
                    { name: "email", type: "email", ph: "Your email" },
                  ].map((f) => (
                    <input key={f.name} type={f.type} name={f.name} placeholder={f.ph} required
                      className="w-full px-4 py-3 rounded-xl bg-black/40 ring-1 ring-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 transition-all" />
                  ))}
                  <textarea name="message" placeholder="Your message" rows="5" required
                    className="w-full px-4 py-3 rounded-xl bg-black/40 ring-1 ring-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 transition-all resize-none" />
                  <button type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all">
                    Send Message
                  </button>
                </form>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/5 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} <span className="text-slate-200 font-medium">Rishabh Prasad</span> · Software Engineer</p>
          <div className="flex items-center gap-4">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target={s.label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.label} className="hover:text-emerald-300 transition-colors">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
