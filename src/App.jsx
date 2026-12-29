import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Facebook, Instagram, Mail, Phone, Monitor, Smartphone, Sparkles } from "lucide-react";

const skills = [
  ["Frontend Development", ["HTML", "CSS", "JavaScript", "React"]],
  ["UI & Design", ["User Interface Implementation", "Website Layout", "Responsive Design", "Color & Spacing"]],
  ["Programming", ["Python", "PHP", "Dart"]],
  ["Tools & Platforms", ["Git", "GitHub", "VS Code", "Vercel", "XAMPP"]]
];

const projects = [
  { n: "01", name: "LACO AI", type: "COLLABORATIVE AI-POWERED WEB PLATFORM", role: "Frontend Developer", desc: "An AI-powered institutional chatbot that helps users find information using official documents and data managed by an institution.", tech: ["React", "Supabase", "AI Integration"], icon: <Sparkles />, logo: "/laco-ai-logo.png", url: "https://lccb-ai-2.vercel.app/" },
  { n: "02", name: "KalamAI", type: "COLLABORATIVE AI · WEB & MOBILE", role: "Developer", desc: "A sugarcane disease detection application that uses image classification to provide predictions, confidence scores, symptoms, and recommended actions.", tech: ["Flutter", "Python", "Machine Learning"], icon: <Smartphone />, logo: "/kalamai-logo.png", url: "https://sugarcane-detection.vercel.app/" },
  { n: "03", name: "KayaKo", type: "COLLABORATIVE MOBILE UI DESIGN", role: "Team member · UI design", desc: "A mobile platform that helps single parents find flexible short-term household jobs while managing childcare responsibilities.", tech: ["Figma", "UI/UX Design"], icon: <Smartphone />, logo: "/kayako-logo.png", url: "https://www.figma.com/design/6suUdte7yyEAvsmTpfrIPQ/ARIGAWORK?node-id=0-1&p=f&t=XvjunYwcfYwBTSML-0" },
  { n: "04", name: "LootVault", type: "COLLABORATIVE FIGMA PROJECT", role: "Frontend Developer", desc: "A dark-themed gaming marketplace for browsing gaming top-ups, digital items, and gift cards, with responsive layouts and simple navigation for a smooth user experience.", tech: ["Figma", "Frontend"], icon: <Monitor />, logo: "/lootvault-logo.png", url: "https://www.figma.com/design/LSZPwkButqBg1ogswSwa7F/MOCKUP-WEB?node-id=0-1&p=f&t=5V6k9eivaYNHZdBf-0" }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const nav = ["Home", "About", "Skills", "Projects", "Contact"];

  useEffect(() => {
    if (!selectedProject) return;
    function closeOnEscape(e) {
      if (e.key === "Escape") setSelectedProject(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const elements = document.querySelectorAll(".section .heading, .about-grid, .skill, .project, .contact-panel");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach(element => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return <>
    <header className="header"><nav className="container nav">
      <a className="brand" href="#home">&lt;<span>iandiv</span>&gt;</a>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {nav.map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{x}</a>)}
      </div>
    </nav></header>

    <main>
      <section className="hero section" id="home"><div className="container hero-grid">
        <div>
          <p className="eyebrow"><i/> OPEN TO OPPORTUNITIES & COLLABORATION</p>
          <h1 className="hero-name" aria-label="IAN DAVE MORENO">
            <span className="name-line name-first" aria-hidden="true">{Array.from("IAN DAVE").map((letter, index) => letter === " " ? <span className="name-space" key={index}>&nbsp;</span> : <span className="name-letter" key={index} style={{ animationDelay: `${index * 65}ms` }}>{letter}</span>)}</span>
            <span className="name-line name-accent" aria-hidden="true">{Array.from("MORENO").map((letter, index) => <span className="name-letter" key={index} style={{ animationDelay: `${(index + 8) * 65}ms` }}>{letter}</span>)}</span>
          </h1>
          <p className="role">Frontend Developer</p>
          <p className="lead">I create clean, modern, and responsive websites with a focus on simple design and great user experiences.</p>
          <div className="actions"><a className="btn primary" href="#projects">Explore My Work <ArrowUpRight size={17}/></a><a className="btn" href="#contact">Let's Connect</a></div>
          <div className="hero-meta"><span>Frontend Development</span><span>Creative Problem Solving</span></div>
        </div>
        <div className="visual"><div className="photo"><img src="/ian-dave.png" alt="Portrait of Ian Dave Moreno" /></div><div className="float bottom">● Always learning</div><p>IMAGINE · ADAPT · NAVIGATE</p></div>
      </div></section>

      <section className="section" id="about">
        <div className="about-motion-bg" aria-hidden="true">
          <svg className="about-bg-volleyball" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="36" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3"/>
            <path d="M50 14c-3 17 1 27 11 36S82 62 86 54M18 36c17 3 28 9 34 21s5 21-1 29M30 79c8-17 18-25 34-27s25 3 31 13M75 24C62 34 55 45 54 60" stroke="#2563EB" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="50" cy="50" r="2.5" fill="#2563EB"/>
          </svg>
          <svg className="about-bg-dancer" viewBox="0 0 100 110" fill="none">
            <circle cx="53" cy="17" r="8" fill="#2563EB"/>
            <path d="M51 31 47 54M47 54 33 76 19 91M47 54 60 64 67 84 84 94" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path className="about-dancer-arm-left" d="M50 35 30 26 19 34" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path className="about-dancer-arm-right" d="M50 35 67 30 78 15" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="container">
        <div className="heading"><p className="eyebrow">01 / GET TO KNOW ME</p><h2>A little <span>about me.</span></h2></div>
        <div className="about-grid"><div className="about-portrait"><img src="/ian-dave-about.jpg" alt="Portrait of Ian Dave Moreno" /></div>
          <div className="muted"><p>Hi! I'm <strong>Ian Dave Moreno</strong>, a 4th-year Bachelor of Science in Information Technology (BSIT) student at <strong>La Consolacion College Bacolod</strong> with an interest in frontend development. I enjoy creating clean, responsive, and user-friendly websites while learning how to turn ideas into functional digital experiences.</p><p> I'm always open to learning new things, discovering different technologies, and improving my skills. I also enjoy exploring mobile development and AI-powered projects. Through every project, I hope to gain more experience, challenge myself, and create something useful for others.</p></div>
        </div>
      </div></section>

      <section className="section tint" id="skills"><div className="container">
        <div className="heading"><p className="eyebrow">02 / WHAT I USE</p><h2>Skills & <span>Tools.</span></h2><p className="muted intro">Technologies and tools I use while learning, designing, and building projects.</p></div>
        <div className="skills">{skills.map(([title, items], i) => <article className="skill" key={title}><small>0{i+1}</small><h3>{title}</h3><div className="tags">{items.map(s => <span key={s}>{s}</span>)}</div></article>)}</div>
  
      </div></section>

      <section className="section" id="projects"><div className="container">
        <div className="heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects I've <span>worked on.</span></h2><p className="muted intro">Academic and development projects that reflect my interests.</p></div>
        <div className="projects">{projects.map(p => <article className="project" key={p.n}>
          <button className="project-preview" type="button" aria-label={`View ${p.name} project details`} onClick={() => setSelectedProject(p)}>
            {p.logo ? <img src={p.logo} alt={`${p.name} logo`} /> : p.icon}
            <span className="project-number">{p.n}</span>
          </button>
          <div className="project-content">
            <small className="eyebrow">{p.type}</small>
            <h3>{p.name}</h3>
            <p className="muted">{p.desc}</p>
            <p className="project-role"><strong>My role:</strong> {p.role}</p>
            <div className="project-footer">
              <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
              <button className="round-link" type="button" aria-label={`View ${p.name} project details`} onClick={() => setSelectedProject(p)}><ArrowUpRight/></button>
            </div>
          </div>
        </article>)}</div>
      </div></section>

      <section className="section" id="contact"><div className="container contact-panel">
        <div><p className="eyebrow">04 / CONTACT</p><h2>Let's connect<br/><span>professionally.</span></h2><p className="muted">For professional inquiries, collaboration, or opportunities, please reach out using the contact details below.</p>
          <div className="contact-methods">
            <a className="contact-method" href="mailto:iandave491@gmail.com"><span className="contact-method-icon"><Mail/></span><span><small>Email</small><strong>iandave491@gmail.com</strong></span><ArrowUpRight/></a>
            <a className="contact-method" href="tel:09076564505"><span className="contact-method-icon"><Phone/></span><span><small>Phone</small><strong>09076564505</strong></span><ArrowUpRight/></a>
          </div>
          <div className="social"><span>Social profiles</span><a href="https://www.facebook.com/09076564505" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook/></a><a href="https://www.instagram.com/yhan.dv" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram/></a></div>
        </div>
      </div></section>
    </main>
    {selectedProject && <div className="project-overlay" role="presentation" onClick={() => setSelectedProject(null)}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-label={`${selectedProject.name} project details`} onClick={e => e.stopPropagation()}>
        <button className="project-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X/></button>
        <div className="project-dialog-preview">
          {selectedProject.logo ? <img src={selectedProject.logo} alt={`${selectedProject.name} logo`} /> : selectedProject.icon}
        </div>
        <small className="eyebrow">{selectedProject.type}</small>
        <h2>{selectedProject.name}</h2>
        <p className="muted">{selectedProject.desc}</p>
        <p className="project-role"><strong>My role:</strong> {selectedProject.role}</p>
        <div className="tags">{selectedProject.tech.map(t => <span key={t}>{t}</span>)}</div>
        {selectedProject.url ? <a className="btn primary project-open" href={selectedProject.url} target="_blank" rel="noreferrer">Open Project <ArrowUpRight size={17}/></a> : <a className="btn primary project-open" href="#contact" onClick={() => setSelectedProject(null)}>Ask About This Project <ArrowUpRight size={17}/></a>}
      </section>
    </div>}
    <footer><div className="container foot"><a className="brand" href="#home">&lt;<span>iandiv</span>&gt;</a><p>Designed & built by Ian Dave · © {new Date().getFullYear()}</p></div></footer>
  </>;
}