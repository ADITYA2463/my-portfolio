import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  Phone,
  Send,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

type Project = {
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  points: string[];
};

type SkillGroup = {
  icon: typeof Code2;
  label: string;
  items: string[];
};

const imageRoot = '/images/';
const portrait = `${imageRoot}WhatsApp_Image_2026-12-06_at_17.47.01.jpeg`;
const corridor = `${imageRoot}WhatsApp_Image_2026-12-06_at_17.46.55_(1).jpeg`;
const redPortrait = `${imageRoot}WhatsApp_Image_2026-12-06_at_17.46.55_(2).jpeg`;
const automotive = `${imageRoot}WhatsApp_Image_2026-12-06_at_17.46.55.jpeg`;
const spotlight = `${imageRoot}WhatsApp_Image_2026-12-06_at_17.46.56.jpeg`;

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

const projects: Project[] = [
  {
    number: '01',
    eyebrow: 'SIEMENS ENERGY / SAP S4HANA',
    title: 'GREENFIELD',
    subtitle: 'SAP S/4HANA IMPLEMENTATION',
    description: 'Custom enterprise engineering for a greenfield SAP S/4HANA implementation, with a focus on clean architecture and dependable delivery.',
    tags: ['ABAP Objects', 'CDS Views', 'RAP', 'OData'],
    image: automotive,
    points: ['Custom ABAP development', 'CDS Views, RAP and OData', 'Debugging and troubleshooting', 'Performance optimization', 'Collaboration with functional teams'],
  },
  {
    number: '02',
    eyebrow: 'JAVA / SPRING BOOT / AWS',
    title: 'LECTURE',
    subtitle: 'MANAGEMENT SYSTEM',
    description: 'An end-to-end learning platform shaped around scalable backend architecture, clear workflows and meaningful progress tracking.',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'AWS'],
    image: redPortrait,
    points: ['Course enrollment and management', 'Lecture delivery and progress tracking', 'Learning analytics', 'AI-powered learning assistant', 'AWS Auto Scaling and load balancing'],
  },
  {
    number: '03',
    eyebrow: 'PYTHON / MACHINE LEARNING',
    title: 'SMARTAGRI',
    subtitle: 'CROP PRICE FORECASTING',
    description: 'A machine learning-based forecasting solution designed to turn live context into clearer decisions for farmers and agricultural ecosystems.',
    tags: ['Python', 'Bi-LSTM', 'Pandas', 'NumPy'],
    image: spotlight,
    points: ['Crop price prediction', 'Weather and crop data integration', 'Bi-LSTM forecasting model', 'Decision support for farmers'],
  },
];

const skillGroups: SkillGroup[] = [
  { icon: Code2, label: 'Programming Languages', items: ['Java', 'SAP ABAP', 'JavaScript', 'Python', 'C++'] },
  { icon: Server, label: 'Backend Development', items: ['Spring Boot', 'Spring Framework', 'REST APIs', 'JDBC', 'Hibernate', 'JPA'] },
  { icon: Layers3, label: 'Frontend Development', items: ['Angular', 'HTML', 'CSS', 'JavaScript', 'SAP Fiori', 'Web Dynpro'] },
  { icon: Database, label: 'Databases', items: ['MySQL', 'SAP HANA', 'Redis'] },
  { icon: Cloud, label: 'Cloud & DevOps', items: ['AWS EC2', 'AWS S3', 'Elastic Load Balancing', 'Auto Scaling', 'CloudWatch', 'Docker', 'Git', 'Maven', 'Apache Kafka'] },
  { icon: Shield, label: 'Core Computer Science', items: ['Data Structures & Algorithms', 'OOP', 'SOLID Principles', 'Design Patterns', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'] },
  { icon: Terminal, label: 'AI & Machine Learning', items: ['Python', 'Pandas', 'NumPy', 'TensorFlow', 'Keras'] },
];

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.7 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Number.isInteger(value) ? Math.floor(progress * value) : Number((progress * value).toFixed(1)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function App() {
  const [showIntro, setShowIntro] = useState(() => sessionStorage.getItem('aditya-intro-seen') !== 'true');
  const [muted, setMuted] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');
  const [maskRevealed, setMaskRevealed] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showIntro]);

  useEffect(() => {
    if (!showIntro) return;
    const timer = window.setTimeout(() => finishIntro(), 4400);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setMaskRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.45 });
    observer.observe(aboutSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-32% 0px -52% 0px', threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const finishIntro = () => {
    sessionStorage.setItem('aditya-intro-seen', 'true');
    setShowIntro(false);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setFormStatus('error');
      return;
    }
    const subject = String(form.get('subject') ?? 'Portfolio enquiry').trim() || 'Portfolio enquiry';
    const body = `Hi Aditya,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
    window.location.href = `mailto:abhadane2406@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormStatus('ready');
    event.currentTarget.reset();
  };

  const marqueeItems = useMemo(() => ['BACKEND ENGINEERING', 'SAP S/4HANA', 'JAVA SYSTEMS', 'INTELLIGENT SOFTWARE'], []);

  return (
    <div className="site-shell">
      {showIntro && (
        <div className="intro-screen" role="dialog" aria-label="Cinematic introduction">
          <div className="intro-backdrop" />
          <div className="intro-noise" />
          <div className="intro-light" />
          <div className="intro-copy">
            <p className="intro-kicker">ADITYA // BEYOND THE CODE</p>
            <h1>ADITYA</h1>
            <p className="intro-role">SOFTWARE ENGINEER <span>/</span> SAP ABAP <span>/</span> JAVA BACKEND</p>
          </div>
          <div className="intro-bottom">
            <span className="intro-line" />
            <span>SCROLL TO ENTER</span>
            <button type="button" onClick={finishIntro}>Skip intro <ArrowUpRight size={14} /></button>
          </div>
          <button className="sound-toggle intro-sound" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            {muted ? 'SOUND OFF' : 'SOUND ON'}
          </button>
        </div>
      )}

      <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
        <button className="brand-mark" type="button" onClick={() => scrollTo('home')} aria-label="Back to home">
          <span className="brand-symbol">A</span>
          <span>ADITYA<span className="brand-dot">.</span></span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.id} className={activeSection === item.id ? 'active' : ''} type="button" onClick={() => scrollTo(item.id)}>{item.label}</button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="sound-toggle" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-scene">
          <div className="hero-image" style={{ backgroundImage: `url(${corridor})` }} />
          <div className="hero-vignette" />
          <div className="hero-grid" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Software engineer / Pune, India <span className="hero-year">2025—</span></p>
            <div className="hero-title-wrap">
              <p className="hero-index">01 <span>/</span> IDENTITY</p>
              <h1><span>ADITYA</span><em>BHADANE</em></h1>
            </div>
            <div className="hero-footer">
              <p>Engineering systems<br />with a sharper point of view.</p>
              <button type="button" className="circle-cta" onClick={() => scrollTo('about')} aria-label="Enter portfolio"><ArrowDownRight size={25} /></button>
            </div>
          </div>
          <div className="hero-side-label">BEYOND / THE / CODE</div>
          <div className="hero-scroll">SCROLL TO EXPLORE <span /></div>
        </section>

        <section className="marquee-band" aria-label="Areas of expertise">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => <span key={`${item}-${index}`}>{item} <b>✦</b></span>)}
          </div>
        </section>

        <section id="about" className="about-section scene-section">
          <div className="section-kicker"><span>02</span><span>BEHIND THE MASK</span><span className="kicker-rule" /></div>
          <div className="about-grid">
            <Reveal className="about-image-column">
              <div className="portrait-frame">
                <img src={portrait} alt="Portrait of Aditya Bhadane" />
                <div className="portrait-red-line" />
                <div className="portrait-caption">ORIGINAL / ADITYA BHADANE</div>
                <svg className={`portrait-mask ${maskRevealed ? 'mask-revealed' : ''}`} viewBox="0 0 100 90" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M4 29 18 11 40 17 50 25 60 17 82 11 96 29 91 65 76 83 59 67 50 57 41 67 24 83 9 65 4 29ZM17 37Q29 28 42 36Q30 52 17 43ZM58 36Q71 28 83 37Q70 52 58 43Z" /></svg>
              </div>
              <p className="image-note">Identity is not a costume.<br /><span>It is what remains when the noise fades.</span></p>
            </Reveal>
            <Reveal className="about-copy" delay={130}>
              <p className="eyebrow">THE DEVELOPER BEHIND THE MASK</p>
              <h2>BEHIND<br /><span>THE CODE.</span></h2>
              <p className="lede">Hey, I’m Aditya — a software developer passionate about backend engineering, SAP technologies, scalable applications and intelligent software solutions.</p>
              <p>I’m an aspiring software engineer currently working at Infosys as an SAP ABAP Developer. I work with SAP S/4HANA development, debugging, troubleshooting and technical problem-solving while building strong foundations in Java, Spring Boot, REST APIs and database management.</p>
              <a className="text-link" href="https://wa.me/917020269349?text=Hi%20Aditya%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20start%20a%20conversation.">Start a conversation <ArrowUpRight size={16} /></a>
            </Reveal>
          </div>
          <div className="stats-grid">
            <Reveal delay={0}><span className="stat-number"><CountUp value={350} suffix="+" /></span><span className="stat-label">DSA PROBLEMS SOLVED</span></Reveal>
            <Reveal delay={80}><span className="stat-number"><CountUp value={8.7} /></span><span className="stat-label">CGPA / 10</span></Reveal>
            <Reveal delay={160}><span className="stat-number"><CountUp value={2} suffix="+" /></span><span className="stat-label">MAJOR PROJECTS</span></Reveal>
            <Reveal delay={240}><span className="stat-number"><CountUp value={2025} /></span><span className="stat-label">JOINED INFOSYS</span></Reveal>
          </div>
        </section>

        <section id="skills" className="skills-section scene-section dark-section">
          <div className="section-kicker"><span>03</span><span>THE ARSENAL</span><span className="kicker-rule" /></div>
          <div className="section-heading-row">
            <div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>BUILT FOR<br /><span>COMPLEXITY.</span></h2></div>
            <p className="section-aside">A practical stack for shipping resilient systems, from enterprise platforms to intelligent applications.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(({ icon: Icon, label, items }, index) => (
              <Reveal key={label} delay={index * 55} className="skill-card">
                <div className="skill-card-head"><Icon size={18} /><span>0{index + 1}</span></div>
                <h3>{label}</h3>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="experience-section scene-section">
          <div className="section-kicker"><span>04</span><span>THE MISSION LOG</span><span className="kicker-rule" /></div>
          <div className="section-heading-row experience-heading"><div><p className="eyebrow">FIELD NOTES</p><h2>THE<br /><span>JOURNEY.</span></h2></div><p className="section-aside">Every role leaves a trace. Every problem teaches a new way through.</p></div>
          <div className="timeline">
            <Reveal className="timeline-item"><div className="timeline-marker">01</div><div className="timeline-meta"><span>JUNE 2025 — PRESENT</span><span>01 / 02</span></div><div className="timeline-content"><h3>INFOSYS LIMITED</h3><p className="timeline-role">SAP ABAP DEVELOPER</p><ul><li>Working on SAP S/4HANA development.</li><li>Developing custom ABAP objects and enhancements.</li><li>Debugging and troubleshooting for ERP business processes.</li><li>Training in Java, Core Java and OOP fundamentals.</li></ul></div></Reveal>
            <Reveal className="timeline-item" delay={160}><div className="timeline-marker">02</div><div className="timeline-meta"><span>JUNE 2024 — DECEMBER 2024</span><span>02 / 02</span></div><div className="timeline-content"><h3>HEFSHINE SOFTWARE</h3><p className="timeline-role">SOFTWARE DEVELOPMENT INTERN</p><ul><li>Developed a Lecture Management System with Java, Spring Boot, REST APIs and MySQL.</li><li>Implemented course management, student enrollment and progress tracking.</li><li>Worked with AWS cloud services, load balancing and Auto Scaling.</li><li>Integrated an AI-powered learning assistant.</li></ul></div></Reveal>
          </div>
        </section>

        <section id="projects" className="projects-section scene-section dark-section">
          <div className="section-kicker"><span>05</span><span>ENGINEERED TO BUILD</span><span className="kicker-rule" /></div>
          <div className="section-heading-row"><div><p className="eyebrow">SELECTED WORK</p><h2>PROJECT<br /><span>UNIVERSE.</span></h2></div><p className="section-aside">Three systems. Three different problems. One constant — build it better than you found it.</p></div>
          <div className="projects-track">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={index * 100} className="project-card-wrap">
                <article className="project-card" onClick={() => setSelectedProject(project)} onKeyDown={(event) => { if (event.key === 'Enter') setSelectedProject(project); }} role="button" tabIndex={0}>
                  <div className="project-image"><img src={project.image} alt="" /><div className="project-image-overlay" /><span className="project-number">PROJECT / {project.number}</span><MoveUpRight className="project-arrow" size={22} /></div>
                  <div className="project-card-copy"><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><div className="project-tags">{project.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div><button type="button" className="project-open" onClick={(event) => { event.stopPropagation(); setSelectedProject(project); }}>Explore project <ArrowUpRight size={15} /></button></div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="track-hint"><span className="track-line" /> DRAG / SCROLL TO EXPLORE <ArrowDownRight size={15} /></div>
        </section>

        <section className="foundation-section scene-section">
          <div className="section-kicker"><span>06</span><span>THE FOUNDATION</span><span className="kicker-rule" /></div>
          <div className="foundation-grid">
            <Reveal><p className="eyebrow">EDUCATION</p><h2>THE<br /><span>ORIGIN.</span></h2><div className="education-list"><div><span>2021 — 2025</span><h3>G.H. RAISONI COLLEGE OF ENGINEERING & MANAGEMENT</h3><p>B.Tech in Information Technology <b> / </b> CGPA: 8.7</p></div><div><span>2019 — 2021</span><h3>R.D.M.P. HIGH SCHOOL & JUNIOR COLLEGE</h3><p>HSC <b> / </b> 86.50%</p></div><div><span>2019</span><h3>SMT. ROTARY ENGLISH SCHOOL</h3><p>CBSE Class X <b> / </b> 87.8%</p></div></div></Reveal>
            <Reveal delay={130} className="achievements"><p className="eyebrow">ACHIEVEMENTS</p><ul><li><Sparkles size={15} /> Solved 350+ DSA problems.</li><li><Sparkles size={15} /> Qualified for Smart India Hackathon 2022 and 2023 at regional level.</li><li><Sparkles size={15} /> Selected as Campus Ambassador Intern under The Sparks Foundation GRIP Program.</li><li><Sparkles size={15} /> Strong understanding of SOLID principles, GoF design patterns and system design.</li></ul><div className="foundation-stamp">EST.<br /><strong>2021</strong><br />ENGINEERING</div></Reveal>
          </div>
        </section>

        <section id="resume" className="resume-section scene-section dark-section">
          <div className="resume-glow" /><div className="section-kicker"><span>07</span><span>THE FULL STORY</span><span className="kicker-rule" /></div>
          <div className="resume-grid"><Reveal><p className="eyebrow">A CLOSER LOOK</p><h2>WANT THE<br /><span>FULL STORY?</span></h2><p className="resume-copy">The work, the tools, the systems thinking — collected in one concise profile.</p><div className="resume-actions"><a className="button button-primary" href="/resume.html" target="_blank" rel="noreferrer">View resume <ExternalLink size={16} /></a><a className="button button-outline" href="/resume.html" download="Aditya-Bhadane-Resume.html">Download profile <Download size={16} /></a></div></Reveal><Reveal delay={140} className="resume-paper-wrap"><div className="resume-paper"><div className="paper-top"><span>ANB / 01</span><span>PROFILE</span></div><div className="paper-red-line" /><h3>ADITYA<br /><span>BHADANE</span></h3><p>SOFTWARE ENGINEER</p><div className="paper-footer"><span>JAVA / ABAP / SYSTEMS</span><span>2025—</span></div></div></Reveal></div>
        </section>

        <section id="contact" className="contact-section scene-section">
          <div className="section-kicker"><span>08</span><span>THE FINAL SCENE</span><span className="kicker-rule" /></div>
          <div className="contact-grid"><Reveal><p className="eyebrow">OPEN CHANNEL</p><h2>LET’S BUILD<br /><span>SOMETHING<br />EXTRAORDINARY.</span></h2><p className="contact-copy">Have an exciting idea, a challenging project or an opportunity to collaborate? Let’s connect and make something meaningful.</p><div className="contact-links"><a href="mailto:abhadane2406@gmail.com"><Mail size={16} /> abhadane2406@gmail.com <ArrowUpRight size={14} /></a><a href="https://wa.me/917020269349?text=Hi%20Aditya%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect." target="_blank" rel="noreferrer"><Phone size={16} /> WhatsApp: +91 7020269349 <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/in/aditya-bhadane-763845286" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a><a href="https://github.com/ADITYA2463" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a></div></Reveal><Reveal delay={140} className="contact-form-wrap"><form className="contact-form" onSubmit={handleContact}><div className="form-row"><label><span>01 / NAME</span><input name="name" placeholder="Your name" /></label><label><span>02 / EMAIL</span><input name="email" type="email" placeholder="you@example.com" /></label></div><label><span>03 / SUBJECT</span><input name="subject" placeholder="What are we building?" /></label><label><span>04 / MESSAGE</span><textarea name="message" rows={5} placeholder="Tell me a little about the mission..." /></label><div className="form-bottom"><button className="button button-primary" type="submit">Send message <Send size={15} /></button>{formStatus === 'error' && <p className="form-feedback error">Please add your name, a valid email and a message of at least 10 characters.</p>}{formStatus === 'ready' && <p className="form-feedback">Your email app is ready with this update. Press Send to deliver it.</p>}</div></form></Reveal></div>
        </section>
      </main>

      <footer className="footer"><span>ADITYA / BEYOND THE CODE</span><span>DESIGNED & ENGINEERED WITH INTENT</span><button type="button" onClick={() => scrollTo('home')}>BACK TO TOP <ArrowUpRight size={14} /></button></footer>

      {selectedProject && <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button><div className="modal-image"><img src={selectedProject.image} alt="" /></div><div className="modal-copy"><p className="eyebrow">PROJECT / {selectedProject.number} — {selectedProject.eyebrow}</p><h2 id="project-title">{selectedProject.title}<span>{selectedProject.subtitle}</span></h2><p>{selectedProject.description}</p><div className="modal-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><ul className="modal-points">{selectedProject.points.map((point) => <li key={point}>{point}</li>)}</ul><span className="placeholder-link">Project link available on request <ArrowUpRight size={14} /></span></div></div></div>}
    </div>
  );
}

export default App;
