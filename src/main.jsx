import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Download, Mail, MapPin, Github, Linkedin, Menu, X,
  Database, Code2, BrainCircuit, ShieldCheck, ChartNoAxesCombined,
  Cpu, Award, GraduationCap, BriefcaseBusiness, ExternalLink, FileText,
  ChevronDown, Send, Sparkles
} from "lucide-react";
import "./styles.css";

const skills = [
  { name: "Data Analytics", level: 4, icon: ChartNoAxesCombined, note: "Power BI · Excel · Data cleaning" },
  { name: "AI Website Building", level: 4, icon: BrainCircuit, note: "AI-assisted prototyping · Lovable" },
  { name: "Python", level: 3, icon: Code2, note: "Programming fundamentals" },
  { name: "Java", level: 3, icon: Code2, note: "Object-oriented programming" },
  { name: "Cyber Security", level: 3, icon: ShieldCheck, note: "Security fundamentals · Phishing awareness" },
  { name: "Data Entry", level: 3, icon: Database, note: "Accuracy · Spreadsheet workflows" },
  { name: "DBMS", level: 2, icon: Database, note: "Database fundamentals" },
];

const projects = [
  {
    number: "01", category: "AI · DEFENCE AWARENESS", title: "Bharat Raksha",
    description: "An AI-assisted website concept focused on defence awareness and guidance. Built as a prototype using an AI-powered website development workflow.",
    tags: ["AI Website", "Lovable AI", "Web Development"],
    link: "https://bharat-defense-guide.lovable.app",
    icon: ShieldCheck
  },
  {
    number: "02", category: "CYBER SECURITY", title: "Phishing Detection Project",
    description: "An AI-assisted project exploring phishing detection and safer digital practices, developed as a learning project.",
    tags: ["Cyber Security", "AI", "Phishing Awareness"],
    link: "",
    icon: ShieldCheck
  },
  {
    number: "03", category: "INTERNET OF THINGS", title: "IoT Water Level Monitoring",
    description: "A team project using an ESP32 and ultrasonic sensor to monitor tank water levels, with relay-based control and a dashboard concept.",
    tags: ["ESP32", "Ultrasonic Sensor", "Relay", "Dashboard"],
    link: "",
    icon: Cpu
  },
];

const certifications = [
  ["AI & Data Science Internship", "Bharat Cares · 4-week online internship · 2026"],
  ["Skill Based Training Program", "Bharat Cares / SBTP · 2-week program"],
  ["Fundamentals of Computers", "IIT Bombay Spoken Tutorial · 2024"],
  ["NCC B Certificate", "National Cadet Corps"],
  ["Finishing Schooling", "Professional skills and workplace readiness"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photo, setPhoto] = useState("/profile.jpg");
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["NCC", "#leadership"], ["Contact", "#contact"]];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">YP</span><span>YASH PATIL<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"></span> OPEN TO INTERNSHIPS & ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Yash <span>Patil</span></h1>
            <h2>ICT Student <i>·</i> Aspiring Data Analyst <i>·</i> AI Enthusiast</h2>
            <p className="hero-intro">I’m an Information & Communication Technology student interested in turning data and emerging technologies into practical solutions. I enjoy learning by building, collaborating with people and taking responsibility.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="btn btn-outline" href="#contact">Contact me <Mail size={16}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/> Surat, Gujarat, India</span><span className="meta-sep"></span><span>Diploma in ICT · Expected 2027</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="photo-frame">
              {photo ? <img src={photo} alt="Yash Patil" /> : <div className="photo-placeholder"><div className="photo-initials">YP</div><span>YOUR PROFILE PHOTO</span><small>Add your photo in <code>public/profile.jpg</code></small></div>}
            </div>
            <div className="floating-card card-top"><Sparkles size={17}/><span><b>Curious mind</b><small>Always learning</small></span></div>
            <div className="floating-card card-bottom"><Award size={18}/><span><b>NCC SUO</b><small>Leadership & discipline</small></span></div>
            <div className="visual-caption">TECHNOLOGY WITH PURPOSE</div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="trust-strip">
          <div className="section-wrap trust-inner"><span>AREAS I’M EXPLORING</span><b>DATA ANALYTICS</b><b>ARTIFICIAL INTELLIGENCE</b><b>CYBER SECURITY</b><b>INTERNET OF THINGS</b></div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT ME</p><h2>Building skills.<br/><em>Creating possibilities.</em></h2></div>
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I’m a diploma student with a practical interest in technology, data and problem-solving.</p><p>My learning journey combines ICT fundamentals with hands-on projects in AI, data analytics, cyber security and IoT. Through academic work, training and NCC, I’ve developed a mindset grounded in discipline, teamwork and continuous improvement.</p><p>I’m currently looking for opportunities where I can contribute, learn from experienced teams and grow into a capable technology professional.</p></div>
            <div className="about-facts">
              <div className="fact"><span>01</span><div><b>Learn by doing</b><small>Turning concepts into working prototypes and projects.</small></div></div>
              <div className="fact"><span>02</span><div><b>People-first mindset</b><small>Communication, collaboration and helping teams feel comfortable.</small></div></div>
              <div className="fact"><span>03</span><div><b>Leadership through service</b><small>Taking responsibility and supporting fellow cadets as an NCC SUO.</small></div></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills"><div className="section-wrap">
          <div className="section-heading"><p className="eyebrow">02 / CAPABILITIES</p><h2>Skills & <em>toolkit.</em></h2><p className="heading-note">A growing foundation across software, analytics and emerging technology.</p></div>
          <div className="skills-layout"><div className="skill-list">{skills.map((skill) => {const Icon=skill.icon; return <div className="skill-row" key={skill.name}><div className="skill-icon"><Icon size={20}/></div><div className="skill-info"><div className="skill-title"><b>{skill.name}</b><span>{skill.level}/5 · developing</span></div><div className="skill-track"><span style={{width:`${skill.level*20}%`}}></span></div><small>{skill.note}</small></div></div>})}</div>
          <div className="tools-panel"><p className="eyebrow">TOOLS I WORK WITH</p><div className="tool-cloud">{["MS Excel","Power BI","Google Sheets","Python","Java","MS Word","PowerPoint","ChatGPT","Gemini","Lovable AI","Canva"].map(t=><span key={t}>{t}</span>)}</div><div className="soft-skills"><p className="eyebrow">PROFESSIONAL STRENGTHS</p><p>Leadership <i>·</i> Communication <i>·</i> Teamwork <i>·</i> Adaptability <i>·</i> Problem-solving</p></div></div></div>
        </div></section>

        <section className="section section-wrap" id="projects">
          <div className="section-heading heading-row"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects with <em>purpose.</em></h2></div><p className="heading-note">Academic and self-driven projects where I’ve explored practical applications of technology.</p></div>
          <div className="project-grid">{projects.map((p)=><article className="project-card" key={p.number}><div className="project-top"><span>{p.number} / PROJECT</span><p.icon size={24}/></div><p className="project-category">{p.category}</p><h3>{p.title}</h3><p className="project-description">{p.description}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.link ? <a className="project-link" href={p.link} target="_blank" rel="noreferrer">View project <ExternalLink size={15}/></a> : <span className="project-status">Learning project · Details available on request</span>}</article>)}</div>
        </section>

        <section className="section experience-section" id="experience"><div className="section-wrap">
          <div className="section-heading"><p className="eyebrow">04 / EXPERIENCE & LEARNING</p><h2>Learning beyond <em>the classroom.</em></h2></div>
          <div className="timeline"><div className="timeline-item"><div className="timeline-date">2026</div><div className="timeline-marker"></div><div className="timeline-content"><div className="timeline-label"><BriefcaseBusiness size={17}/> INTERNSHIP</div><h3>AI & Data Science Intern</h3><h4>Bharat Cares · Online</h4><p>Completed a four-week internship focused on foundational AI and Data Science concepts, basic data cleaning and creating a basic Power BI dashboard. Also completed an 80-hour training program covering English communication and corporate etiquette.</p><div className="tag-row"><span>Data Cleaning</span><span>Power BI</span><span>AI & Data Science</span></div></div></div>
          <div className="timeline-item"><div className="timeline-date">2024</div><div className="timeline-marker"></div><div className="timeline-content"><div className="timeline-label"><Award size={17}/> CERTIFICATION</div><h3>Fundamentals of Computers</h3><h4>IIT Bombay · Spoken Tutorial</h4><p>Completed foundational computer learning through the Spoken Tutorial program.</p></div></div></div>
        </div></section>

        <section className="section section-wrap" id="leadership">
          <div className="leadership-card"><div className="leadership-copy"><p className="eyebrow">05 / LEADERSHIP & SERVICE</p><h2>Discipline in action.<br/><em>Leadership in practice.</em></h2><p>As a Senior Under Officer (SUO) in the college NCC unit, I’ve developed leadership, responsibility, teamwork and confidence through cadet activities and camps.</p><div className="ncc-details"><div><b>Senior Under Officer</b><small>5 Gujarat Battalion NCC · Surat</small></div><div><b>Camp participation</b><small>CATC 2025 · SPNT 2025 · Army Attachment Camp 2026</small></div><div><b>Recognition</b><small>College representative at CATC · 2nd place in debate at SPNT</small></div></div></div><div className="leadership-emblem"><div className="emblem-ring"><Award size={58}/><span>NCC</span></div><p>UNITY & DISCIPLINE</p></div></div>
          <div className="cert-grid">{certifications.map(([title,sub])=><div className="cert-item" key={title}><div className="cert-icon"><GraduationCap size={19}/></div><div><b>{title}</b><small>{sub}</small></div></div>)}</div>
        </section>

        <section className="section education-section" id="education"><div className="section-wrap education-inner"><div><p className="eyebrow">06 / EDUCATION</p><h2>Academic <em>foundation.</em></h2></div><div className="education-card"><div className="edu-icon"><GraduationCap size={25}/></div><div><span className="edu-period">DIPLOMA · EXPECTED 2027</span><h3>Diploma in Information & Communication Technology</h3><p>Dr. S. & S. S. Ghandhy College of Engineering & Technology, Surat</p><div className="edu-metrics"><span><b>84%</b><small>SSC</small></span><span><b>5.81</b><small>Diploma CGPA</small></span><span><b>6.28</b><small>CPI</small></span></div></div></div></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">07 / CONTACT</p><h2>Let’s build something<br/><em>meaningful together.</em></h2><p className="contact-intro">I’m open to entry-level opportunities, internships and conversations with people working in technology and analytics.</p><div className="contact-actions"><a className="btn btn-gold" href="mailto:your.email@example.com"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a><a className="btn btn-light-outline" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a className="btn btn-light-outline" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div><div className="contact-note"><MapPin size={15}/> Surat, Gujarat, India <span>·</span> Available for opportunities</div></div></section>
      </main>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">YP</span><span>YASH PATIL<span className="brand-dot">.</span></span></a><span>Designed to grow with every opportunity.</span><span>© {new Date().getFullYear()} Yash Patil</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
