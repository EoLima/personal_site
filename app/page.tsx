import {
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  DatabaseZap,
  FileCode2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import Image from "next/image";

const stack = [
  "TypeScript",
  "NestJS",
  "C#",
  ".NET",
  "Oracle",
  "React",
  "TypeORM",
  "Swagger",
  "Git",
  "SQL",
];

const principles = [
  {
    icon: Blocks,
    title: "Modular architecture",
    text: "Clear boundaries, dependency injection, reusable services, and maintainable application structure.",
  },
  {
    icon: DatabaseZap,
    title: "Data-heavy systems",
    text: "Oracle queries, procedures, performance analysis, and systems where correctness matters.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise reliability",
    text: "Legacy modernization, operational stability, and fiscal integrations for critical business workflows.",
  },
];

const experience = [
  {
    role: "Back-End Systems Developer",
    company: "SaibWeb Tecnologia",
    period: "Nov 2025 - Present",
    focus: "NestJS APIs, Oracle, integrations, fiscal systems, and enterprise application sustainment.",
  },
  {
    role: "Front-End Systems Developer",
    company: "SaibWeb Tecnologia",
    period: "Jan 2025 - Nov 2025",
    focus: "React microfrontends, reusable components, API integration, and .NET systems evolution.",
  },
  {
    role: "Information Technology Systems Developer",
    company: "SaibWeb Tecnologia",
    period: "Sep 2024 - Jan 2025",
    focus: "C#/.NET, WebForms, Windows Forms, WPF, REST APIs, DevExpress, ACBr, Oracle, and Firebird.",
  },
  {
    role: "Computational Support Analyst",
    company: "SaibWeb Tecnologia",
    period: "Dec 2023 - Sep 2024",
    focus: "ERP support, remote troubleshooting, client communication, and process improvement.",
  },
  {
    role: "IT Support Analyst",
    company: "Aplica - Solucoes em TI",
    period: "May 2023 - Dec 2023",
    focus: "Technical support, service discipline, and hands-on problem solving.",
  },
];

const metrics = [
  ["2+ years", "systems experience"],
  ["10", "core technologies"],
  ["2027", "software engineering degree"],
];

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Lucas Lima home">
            LL
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#journey">Journey</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={16} aria-hidden="true" />
              Back-End Developer | Enterprise Systems
            </p>
            <h1>Lucas Lima dos Anjos</h1>
            <p className="hero-lede">
              I build structured, reliable back-end systems with TypeScript,
              NestJS, C#, .NET, and Oracle - turning complex business rules into
              APIs, integrations, and software that can scale without losing
              clarity.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="mailto:lucasanjosdiscente@gmail.com">
                <Mail size={18} aria-hidden="true" />
                Contact
              </a>
              <a
                className="button secondary"
                href="https://www.linkedin.com/in/lucasl1ima"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                className="icon-button"
                href="https://github.com/EoLima"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub profile"
              >
                <Github size={20} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-meta" aria-label="Location and language">
              <span>
                <MapPin size={16} aria-hidden="true" />
                Aparecida de Goiania, Goias, Brazil
              </span>
              <span>English: professional working proficiency</span>
            </div>
          </div>

          <div className="signal-panel" aria-label="Technical profile snapshot">
            <Image
              className="signal-map"
              src="/signal-map.png"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
            <div className="signal-top">
              <span className="status-dot" />
              <span>production profile</span>
            </div>
            <div className="orbital">
              <div className="core">LL</div>
              <span className="node node-a">API</span>
              <span className="node node-b">SQL</span>
              <span className="node node-c">.NET</span>
              <span className="node node-d">NEST</span>
            </div>
            <div className="terminal-card">
              <div className="terminal-line">
                <span>$</span> deploy lucas-profile --mode enterprise
              </div>
              <div className="terminal-line muted">
                REST contracts, fiscal integrations, modular services
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics-band" aria-label="Professional highlights">
        {metrics.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section about" id="about">
        <div className="section-kicker">
          <TerminalSquare size={18} aria-hidden="true" />
          About me
        </div>
        <div className="split">
          <h2>Back-end engineer in formation, already shaped by real enterprise pressure.</h2>
          <div className="prose">
            <p>
              I work on business-critical applications, with a back-end focus
              and enough front-end fluency to understand the full product path.
              My day-to-day centers on REST APIs, business rules, integrations,
              databases, code quality, and system evolution.
            </p>
            <p>
              I am currently studying Software Engineering at Anhanguera while
              growing as a developer in environments that demand maintainable
              architecture, clear code, and reliable delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="section principles" aria-label="Engineering strengths">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <article className="principle-card" key={item.title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </section>

      <section className="section stack-section">
        <div>
          <div className="section-kicker">
            <Network size={18} aria-hidden="true" />
            Stack
          </div>
          <h2>Tools for systems that need structure, speed, and accountability.</h2>
        </div>
        <div className="stack-cloud" aria-label="Technology stack">
          {stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-kicker">
          <BriefcaseBusiness size={18} aria-hidden="true" />
          Career journey
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.role}`}>
              <div className="timeline-marker" />
              <div>
                <div className="timeline-heading">
                  <h3>{item.role}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="company">{item.company}</p>
                <p>{item.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-band" id="portfolio">
        <div>
          <p className="section-kicker">
            <FileCode2 size={18} aria-hidden="true" />
            Portfolio
          </p>
          <h2>Project case studies are coming next.</h2>
          <p>
            This space is prepared for API architecture writeups, enterprise
            integrations, React interfaces, and selected GitHub work.
          </p>
        </div>
        <a
          className="button primary"
          href="https://github.com/EoLima"
          target="_blank"
          rel="noreferrer"
        >
          View GitHub
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>

      <footer className="footer" id="contact">
        <div>
          <strong>Lucas Lima dos Anjos</strong>
          <span>Back-End Developer | TypeScript | NestJS | C# | .NET | Oracle</span>
        </div>
        <div className="footer-links">
          <a href="mailto:lucasanjosdiscente@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/lucasl1ima" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/EoLima" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
