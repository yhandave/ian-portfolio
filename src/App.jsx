import { useState } from "react";
import { ArrowUpRight, Menu, X, Facebook, Instagram, Mail, Phone, Monitor, Smartphone, Sparkles } from "lucide-react";

const skills = [
  ["Frontend Development", ["HTML", "CSS", "JavaScript", "React"]],
  ["UI & Design", ["User Interface Implementation", "Website Layout", "Responsive Design", "Color & Spacing"]],
  ["Programming", ["Python", "PHP", "Dart"]],
  ["Tools & Platforms", ["Git", "GitHub", "VS Code", "Vercel", "XAMPP"]]
];

const projects = [
  { n: "01", name: "LACO AI", type: "AI-POWERED WEB PLATFORM", desc: "An AI-powered institutional chatbot that helps users find information using official documents and data managed by an institution.", tech: ["React", "Supabase", "AI Integration"], icon: <Sparkles /> },
  { n: "02", name: "KalamAI", type: "AI · WEB & MOBILE", desc: "A sugarcane disease detection application that uses image classification to provide predictions, confidence scores, symptoms, and recommended actions.", tech: ["Flutter", "Python", "Machine Learning"], icon: <Smartphone /> },
  { n: "03", name: "Lost and Found System", type: "WEB APPLICATION", desc: "A web application designed to make reporting and managing lost and found items more organized and convenient.", tech: ["Laravel", "PHP", "SQLite"], icon: <Monitor /> }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const nav = ["Home", "About", "Skills", "Projects", "Contact"];

  function updateForm(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submitForm(e) {
    e.preventDefault();
    const api = import.meta.env.VITE_API_URL;
    if (!api) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
      return;
    }
    try {
      setStatus("Sending...");
      const res = await fetch(`${api}/api/contact`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("Thanks! Your message was received.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("Unable to send. Please email me directly.");
    }
  }

  return <>
    <header className="header"><nav className="container nav">
      <a className="brand" href="#home"><span>ian</span>div.</a>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {nav.map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{x}</a>)}
      </div>
    </nav></header>

    <main>
      <section className="hero section" id="home"><div className="container hero-grid">
        <div>
          <p className="eyebrow"><i/> AVAILABLE TO LEARN & COLLABORATE</p>
          <h1>Ian Dave<br/><span>Moreno</span></h1>
          <p className="role">Frontend Developer</p>
          <p className="lead">I create clean, modern, and responsive websites with a focus on simple design and great user experiences.</p>
          <div className="actions"><a className="btn primary" href="#projects">Explore My Work <ArrowUpRight size={17}/></a><a className="btn" href="#contact">Let's Connect</a></div>
          <div className="hero-meta"><span>Frontend Development</span><span>Creative Problem Solving</span></div>
        </div>
        <div className="visual"><div className="photo"><img src="/ian-dave.png" alt="Portrait of Ian Dave Moreno" /></div><div className="float bottom">● Always learning</div><p>IMAGINE · ADAPT · NAVIGATE</p></div>
      </div></section>

      <section className="section" id="about"><div className="container">
        <div className="heading"><p className="eyebrow">01 / GET TO KNOW ME</p><h2>A little <span>about me.</span></h2></div>
        <div className="about-grid"><div className="about-portrait"><img src="/ian-dave-about.png" alt="Ian Dave Moreno wearing a suit" /></div>
          <div className="muted"><p>Hi! I'm <strong>Ian Dave Moreno</strong>, a 4th-year Bachelor of Science in Information Technology (BSIT) student at <strong>La Consolacion College Bacolod</strong> with an interest in frontend development. I enjoy creating clean, responsive, and user-friendly websites while learning how to turn ideas into functional digital experiences.</p><p> I'm always open to learning new things, discovering different technologies, and improving my skills. I also enjoy exploring mobile development and AI-powered projects. Through every project, I hope to gain more experience, challenge myself, and create something useful for others.</p></div>
        </div>
      </div></section>

      <section className="section tint" id="skills"><div className="container">
        <div className="heading"><p className="eyebrow">02 / WHAT I USE</p><h2>Skills & <span>Tools.</span></h2><p className="muted intro">Technologies and tools I use while learning, designing, and building projects.</p></div>
        <div className="skills">{skills.map(([title, items], i) => <article className="skill" key={title}><small>0{i+1}</small><h3>{title}</h3><div className="tags">{items.map(s => <span key={s}>{s}</span>)}</div></article>)}</div>
  
      </div></section>

      <section className="section" id="projects"><div className="container">
        <div className="heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects I've <span>worked on.</span></h2><p className="muted intro">Academic and development projects that reflect my interests.</p></div>
        <div className="projects">{projects.map(p => <article className="project" key={p.n}><div className="number">{p.n}</div><div className="project-icon">{p.icon}</div><div><small className="eyebrow">{p.type}</small><h3>{p.name}</h3><p className="muted">{p.desc}</p><div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div></div><a className="round-link" href="#contact" aria-label={`Ask about ${p.name}`}><ArrowUpRight/></a></article>)}</div>
      </div></section>

      <section className="section" id="contact"><div className="container contact-panel">
        <div><p className="eyebrow">04 / GET IN TOUCH</p><h2>Have an idea?<br/><span>Let's talk.</span></h2><p className="muted">I'm open to learning opportunities, collaboration, and projects that help me grow as a developer. Feel free to send me a message.</p>
          <a className="email" href="mailto:iandave491@gmail.com"><Mail/> iandave491@gmail.com</a>
          <a className="email" href="tel:09076564505"><Phone/> 09076564505</a>
          <div className="social"><a href="https://www.facebook.com/09076564505" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook/></a><a href="https://www.instagram.com/yhan.dv" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram/></a></div>
        </div>
        <form onSubmit={submitForm}><label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required/></label><label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required/></label><label>Your message<textarea name="message" rows="4" value={form.message} onChange={updateForm} placeholder="Tell me about your idea..." required/></label><button className="btn primary" type="submit">Send message <ArrowUpRight size={17}/></button>{status && <small className="muted">{status}</small>}</form>
      </div></section>
    </main>
    <footer><div className="container foot"><a className="brand" href="#home"><span>iandiv</span>.</a><p>Designed & built by Ian Dave · © {new Date().getFullYear()}</p></div></footer>
  </>;
}