"use client";

import { useEffect, useState } from "react";

type Project = {
  num: string;
  name: string;
  desc: string;
  stack: string[];
  summary: string;
  contributions: string[];
  image?: string;
};

const projects: Project[] = [
  {
    num: "PROJECT_01",
    name: "Remittance Transaction Processing System",
    desc: "Core back-end platform for processing remittance transactions at scale. Built with ASP.NET and VB.NET, featuring automated validation logic, error recovery flows, and detailed audit trails for every transaction lifecycle.",
    stack: ["ASP.NET", "VB.NET", "MS SQL Server", "C#", "PostgreSQL"],
    summary:
      "An internal platform handling end-to-end remittance transactions for a financial services company — covering validation, processing, error recovery, and full audit logging across the transaction lifecycle.",
    contributions: [
      "Built core transaction validation and processing logic in ASP.NET and VB.NET",
      "Implemented automated error recovery flows for failed or stuck transactions",
      "Designed audit trail tables and logging to track transaction state changes end-to-end",
      "Optimized SQL Server queries handling high transaction volumes",
    ],
    image: "/bcremit.jpg",
  },
  {
    num: "PROJECT_02",
    name: "GIS Web App",
    desc: "The complete front-end layer of the GIS utility platform — covering everything from the interactive map dashboard and modal-driven CRUD to bulk data tables, multi-select filters, inline editing, and real-time AJAX-powered views across every asset module.",
    stack: ["REST APIs", "SOAP", "Unified API", "C#", "Secure Auth"],
    summary:
      "A shared integration layer that lets the company's systems talk to multiple third-party financial partners, each with different API protocols and security requirements.",
    contributions: [
      "Built adapters for REST, SOAP, and Unified API protocols behind a common interface",
      "Implemented token-based auth, HMAC digital signatures, and certificate-based handshakes",
      "Handled both trusted CA and self-signed certificate verification per partner requirements",
      "Wrote retry and error-handling logic for unreliable third-party endpoints",
    ],
    image: "/SampleGIS.png",
  },
  {
    num: "PROJECT_03",
    name: "Workflow Automation Console App Suite",
    desc: "Built a suite of console applications that automated repetitive back-office tasks — including scheduled reporting, transaction batch processing, and system health monitoring — significantly reducing manual intervention.",
    stack: ["C#", "VB.NET", ".NET Framework", "Console Apps", "Task Scheduler"],
    summary:
      "A collection of scheduled console apps that replaced manual back-office routines — daily reports, batch transaction runs, and system health checks.",
    contributions: [
      "Designed and built each console app from scratch in C# and VB.NET",
      "Set up Windows Task Scheduler jobs for recurring reporting and batch jobs",
      "Added logging and email alerts so failures surface automatically",
      "Reduced manual daily tasks from hours of work to fully automated runs",
    ],
  },
  {
    num: "PROJECT_04",
    name: "Secure Certificate Auth Module",
    desc: "Implemented a reusable authentication module supporting multiple security models — JWT tokens, HMAC digital signatures, and both trusted CA and self-signed certificate verification for third-party API connections.",
    stack: ["C#", "JWT", "Digital Signatures", "SSL/TLS", ".NET Framework"],
    summary:
      "A reusable C# auth module that standardized how the company's apps authenticate against third-party APIs — supporting JWT, digital signatures, and certificate-based auth.",
    contributions: [
      "Built JWT token generation and validation logic",
      "Implemented HMAC digital signature signing for partner-required requests",
      "Added support for both trusted CA and self-signed certificate verification",
      "Packaged the module for reuse across multiple integration projects",
    ],
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent">("idle");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const onScroll = () => {
      let current = "";
      sections.forEach((s) => {
        const el = s as HTMLElement;
        if (window.scrollY >= el.offsetTop - 100) current = el.id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".timeline-item, .project-card, .skill-group, .edu-card")
      .forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
      });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleSend = () => {
    setSendState("sending");
    setTimeout(() => {
      setSendState("sent");
      setTimeout(() => setSendState("idle"), 3000);
    }, 1500);
  };

  const navItems = ["about", "skills", "experience", "projects", "education", "contact"];

  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-logo">
          sean<span>@dev</span>:~$
        </div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className={activeSection === item ? "active" : ""}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-grid-bg"></div>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="hero-eyebrow fade-in">Available for opportunities</div>
          <h1 className="hero-name fade-in delay-1">Sean</h1>
          <div className="hero-title fade-in delay-2">
            Full Stack Developer<span className="cursor-blink"></span>
          </div>
          <p className="hero-desc fade-in delay-3">
            Skilled in <span className="hl">.NET, VB, and C#</span> with deep expertise in{" "}
            <span className="hl">REST, SOAP &amp; Unified API</span> integrations and secure
            authentication. Proven in automating workflows, building console apps, and delivering{" "}
            <span className="hl">high-performance back-end solutions</span> that streamline
            operations.
          </p>
          <div className="hero-cta fade-in delay-4">
            <a href="#projects" className="btn btn-primary">
              ▸ View Projects
            </a>
            <a href="/sean-cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Resume
            </a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">3+</div>
            <div className="stat-label">Years Exp.</div>
          </div>
          <div className="stat">
            <div className="stat-num">10+</div>
            <div className="stat-label">Projects Built</div>
          </div>
          <div className="stat">
            <div className="stat-num">3</div>
            <div className="stat-label">API Types</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-header">
          <span className="section-tag">01</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-line"></div>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Hey! I&apos;m <span className="hg">Sean</span>, an experienced Full Stack Developer
              skilled in <span className="hl">.NET, VB, and C#</span>, specializing in REST, SOAP,
              and Unified API integrations with secure authentication.
            </p>
            <p>
              I have a proven track record in <span className="hl">automating workflows</span>,
              building console applications, and developing robust reporting systems that boost
              operational efficiency across enterprise environments.
            </p>
            <p>
              My database expertise spans both <span className="hl">Microsoft SQL Server</span>{" "}
              and <span className="hl">PostgreSQL</span> — including query optimization,
              performance tuning, and hands-on experience in{" "}
              <span className="hl">system migration from MS SQL to PostgreSQL</span>.
            </p>
            <p>
              I consistently deliver{" "}
              <span className="hl">secure, reliable, and high-performance back-end solutions</span>{" "}
              — from API integrations with token-based and digital signature authentication to
              automated transaction processing and system monitoring tools.
            </p>
            <p>
              When I&apos;m not building systems, I&apos;m thinking about{" "}
              <span className="hl">clean API design</span>, database reliability, and engineering
              flows that just work.
            </p>
          </div>
          <div className="terminal-card">
            <div className="terminal-bar">
              <span className="dot dot-r"></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
              <span className="terminal-title">sean_profile.json</span>
            </div>
            <div className="terminal-body">
              <div className="t-line">
                <span className="t-prompt">$</span>
                <span className="t-cmd">cat sean_profile.json</span>
              </div>
              <div className="t-line" style={{ marginTop: 8 }}>
                <span className="t-out">{"{"}</span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;name&quot;</span>:{" "}
                  <span className="t-string">&quot;Sean&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;role&quot;</span>:{" "}
                  <span className="t-string">&quot;Full Stack Developer&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;location&quot;</span>:{" "}
                  <span className="t-string">&quot;Philippines 🇵🇭&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;experience&quot;</span>:{" "}
                  <span className="t-num">3</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;stack&quot;</span>: [
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;C#&quot;</span>,{" "}
                  <span className="t-string">&quot;VB.NET&quot;</span>,{" "}
                  <span className="t-string">&quot;ASP.NET&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;MS SQL&quot;</span>,{" "}
                  <span className="t-string">&quot;PostgreSQL&quot;</span>
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">],</span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;focus&quot;</span>: [
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;REST / SOAP / Unified API&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;Workflow Automation&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;SQL Optimization&quot;</span>,
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  &nbsp;&nbsp;<span className="t-string">&quot;DB Migration&quot;</span>
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">],</span>
              </div>
              <div className="t-line">
                <span className="t-out">
                  <span className="t-key">&quot;available&quot;</span>:{" "}
                  <span className="t-num" style={{ color: "#00e5a0" }}>
                    true
                  </span>
                </span>
              </div>
              <div className="t-line">
                <span className="t-out">{"}"}</span>
              </div>
              <div className="t-line" style={{ marginTop: 8 }}>
                <span className="t-prompt">$</span>
                <span className="cursor-blink" style={{ marginLeft: 4 }}></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-header">
          <span className="section-tag">02</span>
          <h2 className="section-title">Skills &amp; Tech Stack</h2>
          <div className="section-line"></div>
        </div>
        <div className="skills-grid">
          <div className="skill-group" style={{ ["--accent" as string]: "var(--green)" }}>
            <div className="skill-group-title">Back-End &amp; Frameworks</div>
            <div className="skill-tags">
              {["C#", "VB", "VB.NET", "ASP.NET", ".NET Framework"].map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="skill-group" style={{ ["--accent" as string]: "var(--cyan)" }}>
            <div className="skill-group-title">Databases</div>
            <div className="skill-tags">
              {[
                "Microsoft SQL Server",
                "PostgreSQL",
                "SQL Optimization",
                "DB Migration (MS SQL → PostgreSQL)",
              ].map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="skill-group" style={{ ["--accent" as string]: "var(--amber)" }}>
            <div className="skill-group-title">Front-End</div>
            <div className="skill-tags">
              {["HTML", "CSS", "JavaScript", "jQuery", "React"].map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="skill-group" style={{ ["--accent" as string]: "var(--red)" }}>
            <div className="skill-group-title">Integration &amp; Automation</div>
            <div className="skill-tags">
              {[
                "REST APIs",
                "SOAP",
                "Unified API",
                "Console Apps",
                "Workflow Automation",
                "Secure Auth (Tokens / Certs)",
              ].map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="skill-group" style={{ ["--accent" as string]: "#9b7fe8" }}>
            <div className="skill-group-title">Tools</div>
            <div className="skill-tags">
              {["GitHub", "Microsoft Visual Studio", "VS Code", "SOAP UI", "Postman", "Beyond Compare"].map(
                (tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-header">
          <span className="section-tag">03</span>
          <h2 className="section-title">Work Experience</h2>
          <div className="section-line"></div>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-meta">
              <span className="job-title">Full Stack Developer</span>
              <span className="job-company">Electric Distribution Utility</span>
              <span className="job-period">JAN 2026 — PRESENT</span>
            </div>
            <p className="job-desc">
              I&apos;m the main developer on a GIS-based facilities management system built for an
              electric distribution utility. The platform maps and manages the entire
              infrastructure chain — from substations and feeders down to individual poles,
              transformers, load centers, service drops, and customer connections — all within a
              multi-tenant architecture serving multiple companies from a single codebase.
            </p>
            <ul className="job-achievements">
              <li>Built the full-stack system on ASP.NET MVC 4.7.2 with a WCF service layer, SQL Server, jQuery/Bootstrap, and OpenLayers for interactive map rendering</li>
              <li>Designed and implemented dozens of stored procedures covering complex joins, temp tables, dynamic SQL, and bulk operations across the electrical distribution domain</li>
              <li>Developed a Transformer Warehouse module with bulk add/update flows, multi-select filters, inline editable previews, and Excel export via ClosedXML</li>
              <li>Built a Construction Code automation system that resolves and persists construction codes automatically based on installed transformer KVA values</li>
              <li>Added full history and audit modules across all major asset types — poles, load centers, transformers, lines — with consistent CRUD patterns throughout</li>
              <li>Implemented a per-user GIS layer preference system with debounced JS saving, MERGE upsert stored procedures, and WCF/MVC endpoints to persist map state across sessions</li>
              <li>Tackled and resolved production issues including WCF message quota errors, IIS deployment misconfigurations, and critical SP rollback bugs affecting bulk data operations</li>
            </ul>
          </div>

          <div className="timeline-item">
            <div className="timeline-meta">
              <span className="job-title">Full Stack Developer</span>
              <span className="job-company">BC Remittance Ltd.</span>
              <span className="job-period">AUG 2022 — OCT 2025</span>
            </div>
            <p className="job-desc">
              Worked as a back-end focused full stack developer at a remittance company, where I
              spent most of my time integrating financial APIs, keeping the database running
              efficiently, and building tools that made the team&apos;s daily operations a lot
              less painful.
            </p>
            <ul className="job-achievements">
              <li>Built and maintained back-end applications using VB.NET, C# and ASP.NET — handling everything from new features to production bug fixes</li>
              <li>Tuned queries and optimized schemas across both MS SQL and PostgreSQL, which made a noticeable difference in response times on heavier workloads</li>
              <li>Wired up REST, SOAP, and Unified API integrations with proper security in place — tokens, digital signatures, and certificate handling for third-party connections</li>
              <li>Wrote console apps that automated reporting, transaction processing, and system monitoring jobs that were previously done manually</li>
              <li>Led the migration from MS SQL Server to PostgreSQL, handling schema rewrites, data validation, and keeping things running smoothly during the cutover</li>
            </ul>
          </div>

          <div className="timeline-item">
            <div className="timeline-meta">
              <span className="job-title">QA Analyst Intern</span>
              <span className="job-company">Hooli Software</span>
              <span className="job-period">MAR 2022 — JUN 2022</span>
            </div>
            <p className="job-desc">
              My first real exposure to a software team — I was part of the QA side, helping
              catch issues before they shipped and making sure what the developers built actually
              matched what was expected.
            </p>
            <ul className="job-achievements">
              <li>Tested web and mobile apps end-to-end, covering core functionality, edge cases, and regression scenarios</li>
              <li>Wrote Test Cases and User Stories to document expected behavior and acceptance criteria</li>
              <li>Re-tested bug fixes after developers resolved reported issues, confirming they were properly closed</li>
              <li>Kept the team updated with clear QA reports on what was done, what was in progress, and what was still blocking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-header">
          <span className="section-tag">04</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-line"></div>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.num}>
              <div className="project-num">{p.num}</div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span className="stack-badge" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href="#"
                  className="project-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedProject(p);
                  }}
                >
                  ▸ View Details
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="terminal-bar">
              <span className="dot dot-r" onClick={() => setSelectedProject(null)} style={{ cursor: "pointer" }}></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
              <span className="terminal-title">{selectedProject.num.toLowerCase()}.json</span>
            </div>
            <div className="modal-body">
              <div className="project-num">{selectedProject.num}</div>
              <div className="project-name">{selectedProject.name}</div>
              <div className="project-stack">
                {selectedProject.stack.map((s) => (
                  <span className="stack-badge" key={s}>
                    {s}
                  </span>
                ))}
              </div>

              <div className="modal-section">
                <div className="modal-section-title">// summary</div>
                <p className="modal-section-text">{selectedProject.summary}</p>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">// what_i_did</div>
                <ul className="job-achievements">
                  {selectedProject.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {selectedProject.image && (
                <div className="modal-section">
                  <div className="modal-section-title">// preview</div>
                  <img
                    className="modal-image"
                    src={selectedProject.image}
                    alt={`${selectedProject.name} screenshot`}
                  />
                </div>
              )}

              <button className="btn btn-ghost" onClick={() => setSelectedProject(null)}>
                ▸ Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDUCATION */}
      <section id="education">
        <div className="section-header">
          <span className="section-tag">05</span>
          <h2 className="section-title">Education</h2>
          <div className="section-line"></div>
        </div>
        <div className="edu-grid">
          <div className="edu-card">
            <div className="edu-icon">🎓</div>
            <div>
              <div className="edu-degree">Bachelor of Science in Computer Science</div>
              <div className="edu-school">City College of Angeles</div>
              <div className="edu-year">2018 — 2022</div>
              <div className="edu-note">
                Focused on software engineering, database systems, data structures, and
                application development.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section-header">
          <span className="section-tag">06</span>
          <h2 className="section-title">Contact</h2>
          <div className="section-line"></div>
        </div>
        <div className="contact-wrapper">
          <div>
            <div className="contact-intro">
              Let&apos;s build something
              <br />
              <span>great together.</span>
            </div>
            <p className="contact-text">
              I&apos;m currently open to new opportunities — whether it&apos;s a full-time role, a
              contract project, or a technical collaboration. Drop me a message and I&apos;ll get
              back to you promptly.
            </p>
            <div className="contact-links">
              <a href="mailto:seanarceo29@gmail.com" className="contact-item">
                <span className="contact-item-icon">✉</span>
                <div>
                  <div className="contact-item-label">Email</div>
                  <div className="contact-item-val">seanarceo29@gmail.com</div>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/sean-arceo-6b35a4247/" className="contact-item" target="_blank">
                <span className="contact-item-icon">in</span>
                <div>
                  <div className="contact-item-label">LinkedIn</div>
                  <div className="contact-item-val">linkedin.com/in/sean-arceo-6b35a4247</div>
                </div>
              </a>
              <a href="#" className="contact-item">
                <span className="contact-item-icon">📍</span>
                <div>
                  <div className="contact-item-label">Location</div>
                  <div className="contact-item-val">Angeles, Central Luzon, Philippines</div>
                </div>
              </a>
            </div>
          </div>
          <div>
            <div className="terminal-card">
              <div className="terminal-bar">
                <span className="dot dot-r"></span>
                <span className="dot dot-y"></span>
                <span className="dot dot-g"></span>
                <span className="terminal-title">send_message.sh</span>
              </div>
              <div className="terminal-body" style={{ padding: 24 }}>
                <div className="contact-form">
                  <div className="form-group">
                    <label className="form-label">// your_name</label>
                    <input className="form-input" type="text" placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">// your_email</label>
                    <input className="form-input" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">// subject</label>
                    <input className="form-input" type="text" placeholder="Project Collaboration" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">// message</label>
                    <textarea className="form-textarea" placeholder="Hi Sean, I'd love to discuss..."></textarea>
                  </div>
                  <button
                    className="btn btn-primary form-submit"
                    onClick={handleSend}
                    disabled={sendState === "sending"}
                    style={sendState === "sent" ? { background: "#00c88a" } : undefined}
                  >
                    {sendState === "idle" && "▸ Execute send()"}
                    {sendState === "sending" && "▸ Sending..."}
                    {sendState === "sent" && "✓ Message Sent!"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          // Built by <span>Sean</span> · Full Stack Developer
        </div>
        <div>
          <span>©</span> 2025 · sean@dev:~$
        </div>
      </footer>
    </>
  );
}
