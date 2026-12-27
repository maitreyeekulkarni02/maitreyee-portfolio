'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Menu, X, Volume2, VolumeX, Github, Linkedin, Mail, Orbit } from 'lucide-react';
import { Entrance } from './Entrance';
import { projects, skills, experience, leadership, certifications } from '@/lib/data';
import TargetCursor from './TargetCursor';
import FolderFloat from './FolderFloat';
import TextType from './TextType';
import FlowingMenu from './FlowingMenu';

gsap.registerPlugin(ScrollTrigger);

function useSoundCue(enabled: boolean) {
  const clickAudio = useRef<HTMLAudioElement | null>(null);
  const engineAudio = useRef<HTMLAudioElement | null>(null);
  const enabledRef = useRef(enabled);
  const engineStopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  enabledRef.current = enabled;
  useEffect(() => {
    const click = new Audio('/audio/dragon-studio-pop-402324.mp3');
    click.preload = 'auto'; click.volume = 0.16;
    const engine = new Audio('/audio/dragon-studio-car-engine-roaring-376881.mp3');
    engine.preload = 'auto'; engine.loop = true; engine.volume = 0.34;
    clickAudio.current = click; engineAudio.current = engine;
    return () => { click.pause(); engine.pause(); clickAudio.current = null; engineAudio.current = null; };
  }, []);
  const play = useCallback(() => {
    if (!enabledRef.current || !clickAudio.current) return;
    const audio = clickAudio.current;
    audio.pause(); audio.currentTime = 0;
    void audio.play().catch(() => { /* Browser requires a user gesture; next interaction retries. */ });
  }, []);
  const startEngine = useCallback(() => {
    if (!enabledRef.current || !engineAudio.current) return;
    if (engineStopTimer.current) { clearTimeout(engineStopTimer.current); engineStopTimer.current = null; }
    const audio = engineAudio.current;
    if (!audio.paused) return;
    void audio.play().catch(() => { /* Browser autoplay restrictions are respected. */ });
  }, []);
  const stopEngine = useCallback(() => {
    const audio = engineAudio.current;
    if (!audio) return;
    if (engineStopTimer.current) { clearTimeout(engineStopTimer.current); engineStopTimer.current = null; }
    audio.pause();
    audio.currentTime = 0;
  }, []);
  const pauseEngineAfterMotion = useCallback(() => { if (engineStopTimer.current) clearTimeout(engineStopTimer.current); engineStopTimer.current = setTimeout(() => { const audio = engineAudio.current; if (audio) { audio.pause(); audio.currentTime = 0; } engineStopTimer.current = null; }, 260); }, []);
  const close = useCallback(() => { stopEngine(); if (clickAudio.current) { clickAudio.current.pause(); clickAudio.current.currentTime = 0; } }, [stopEngine]);
  return { play, close, startEngine, stopEngine, pauseEngineAfterMotion };
}

function FlyingCar() {
  return <div className="car-wrap" aria-hidden="true"><div className="car-shadow"/><svg className="flying-car" viewBox="0 0 240 112" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M45 68 61 45Q69 34 91 31L144 31Q160 32 174 49L197 61 216 66Q224 69 222 80L216 88 25 88 19 81Q17 72 27 69Z" fill="#C5F7FF" stroke="#E8FCFF" strokeWidth="2"/><path d="m76 47 14-11h51q13 1 23 16H70Z" fill="#183746" stroke="#70D9F0" strokeWidth="2"/><path d="m111 37-3 15M162 54l17 7" stroke="#8BEAFF" strokeWidth="2"/><path d="M30 75H4M25 82H0M211 74h25M217 82h22" stroke="#38DDF8" strokeWidth="3" strokeLinecap="round"/><path d="M50 89h30m85 0h30" stroke="#6FEAFF" strokeWidth="4" strokeLinecap="round"/><circle cx="62" cy="88" r="7" fill="#172B37" stroke="#A8F3FF" strokeWidth="2"/><circle cx="185" cy="88" r="7" fill="#172B37" stroke="#A8F3FF" strokeWidth="2"/><path d="M92 31 82 21h68l-8 10" stroke="#9CEEFF" strokeWidth="2"/><path d="M112 20h10m7 0h10" stroke="#9CEEFF" strokeWidth="3" strokeLinecap="round"/></svg><span className="car-label">MK / FLIGHT SYSTEMS</span></div>;
}

export function Portfolio() {
  const root = useRef<HTMLElement>(null);
  const journey = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [sound, setSound] = useState(true);
  const { play, close, startEngine, stopEngine, pauseEngineAfterMotion } = useSoundCue(sound);
  useEffect(() => {
    try { const saved = window.sessionStorage.getItem('mk-portfolio-sound'); if (saved !== null) setSound(saved === 'on'); } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => {
    try { window.sessionStorage.setItem('mk-portfolio-sound', sound ? 'on' : 'off'); } catch { /* Storage is optional. */ }
  }, [sound]);

  useEffect(() => {
    const ids = ['top','about','journey','research','awards','leadership','education','certifications','skills','contact'];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, .15, .35, .6] });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('a,button')) play();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [play]);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.to('.hero-orbit', { rotate: 360, duration: 42, repeat: -1, ease: 'none' });
      gsap.to('.hero-scan', { yPercent: 260, duration: 5, repeat: -1, ease: 'none' });
      gsap.to('.ticker-track', { xPercent: -50, duration: 32, repeat: -1, ease: 'none' });
      if (journey.current && track.current && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        const panels = gsap.utils.toArray<HTMLElement>('.journey-panel');
        const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
        const tl = gsap.timeline({ scrollTrigger: { trigger: journey.current, start: 'top top', end: () => `+=${distance()}`, scrub: 1, pin: true, invalidateOnRefresh: true, onToggle: (self) => { if (!self.isActive) stopEngine(); }, onUpdate: () => { startEngine(); pauseEngineAfterMotion(); } } });
        tl.to(track.current, { x: () => -distance(), duration: 1, ease: 'none' }, 0).to('.car-wrap', { x: () => window.innerWidth * .66, y: -18, rotate: -2, duration: 1, ease: 'none' }, 0);
        panels.forEach((panel, i) => { const scene = panel.querySelector('.scene-orb'); if (scene) tl.fromTo(scene, { scale: .72, rotate: -16, opacity: .35 }, { scale: 1, rotate: 8, opacity: 1, duration: .35 }, i * .065); const tech = panel.querySelectorAll('.project-tags span'); if (tech.length) tl.fromTo(tech, { y: 15, opacity: 0, scale: .92 }, { y: 0, opacity: 1, scale: 1, stagger: .045, duration: .28, ease: 'power2.out' }, i * .065 + .035); const repo = panel.querySelector('.repo-link'); if (repo) tl.fromTo(repo, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .25 }, i * .065 + .07); });
      }
    }, root);
    return () => { ctx.revert(); close(); };
  }, [close, startEngine, stopEngine, pauseEngineAfterMotion]);

  const toggleSound = () => { const next = !sound; setSound(next); if (!next) { stopEngine(); close(); } else { window.setTimeout(() => { play(660); const r = journey.current?.getBoundingClientRect(); if (r && r.top < window.innerHeight && r.bottom > 0) startEngine(); }, 0); } };
  const closeMenu = () => setMenuOpen(false);
  return <>
    <Entrance />
    <TargetCursor />
      <aside className="side-dock" aria-label="Section navigation"><span className="dock-label">NAVIGATE</span>{[{id:"top",label:"Home",n:"00"},{id:"about",label:"About",n:"01"},{id:"journey",label:"Projects",n:"02"},{id:"research",label:"Research & experience",n:"03"},{id:"awards",label:"Awards & recognition",n:"04"},{id:"leadership",label:"Leadership",n:"05"},{id:"education",label:"Education",n:"06"},{id:"skills",label:"Interests & skills",n:"07"},{id:"certifications",label:"Certifications",n:"08"},{id:"contact",label:"Contact",n:"09"}].map(item=><a href={`#${item.id}`} key={item.id} className={activeSection===item.id?'active':''} data-cursor-label={item.label}><small>{item.n}</small><span>{item.label}</span></a>)}<div className="dock-orbit">✳</div></aside>
    <main ref={root} className="site-shell" id="top">
      <header className="site-header"><a className="wordmark cursor-target" href="#top" data-cursor-label="HOME">MK<span> / 26</span></a><div className="header-center">PERSONAL PORTFOLIO / AI + RESEARCH + ENGINEERING</div><div className="header-actions"><button className="sound-toggle" onClick={toggleSound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>{sound ? <Volume2 size={15}/> : <VolumeX size={15}/>} <span>SOUND {sound ? 'ON' : 'OFF'}</span></button><a className="header-cta magnetic" data-magnetic="true" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={14}/></a><button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>{menuOpen ? <X/> : <Menu/>}</button></div></header>
      {menuOpen && <FlowingMenu onClose={closeMenu}/> }

      <section className="hero"><div className="hero-topline"><span><i className="live-dot"/> INDEPENDENT MIND. BUILDING IN PUBLIC.</span><span>INDIA — AI / RESEARCH / BUILDING</span></div>
        <div className="hero-grid"><div className="hero-copy"><p className="hero-name" data-reveal><strong>MAITREYEE ANIL KULKARNI</strong><span>AI / DATA SCIENCE UNDERGRADUATE</span></p><h1><span>Building</span><br/><em><TextType text={["intelligence.", "useful AI.", "better systems."]} typingSpeed={58} deletingSpeed={30} pauseDuration={1700}/></em></h1><p className="hero-summary" data-reveal>I am Maitreyee — an AI & Data Science undergraduate exploring machine learning, LLM systems and applied research. I turn questions into experiments, and experiments into things people can explore.</p><div className="hero-links" data-reveal><a className="primary-link magnetic cursor-target" data-magnetic="true" data-cursor-label="EXPLORE PROJECTS" href="#journey">EXPLORE MY WORK <ArrowDownRight size={17}/></a><a className="social-hero-link cursor-target" data-cursor-label="GITHUB" href="https://github.com/maitreyeekulkarni02" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ArrowUpRight size={13}/></a><a className="social-hero-link cursor-target" data-cursor-label="LINKEDIN" href="https://www.linkedin.com/in/maitreyee-kulkarni-95461b28a" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={13}/></a></div><div className="hero-data"><span>01 / AI & DATA SCIENCE</span><span>02 / ML + LLM SYSTEMS</span><span>03 / INDIA · 2026</span></div></div>
          <div className="hero-visual"><div className="hero-orbit"><span className="orbit-node"/><span className="orbit-label">LEARNING / BUILDING / REPEATING</span></div><div className="hero-photo"><Image src="/images/maitreyee-portrait.webp" alt="Maitreyee Anil Kulkarni in her Sanjivani University blazer" fill priority sizes="(max-width: 800px) 78vw, 38vw" style={{objectFit:'cover',objectPosition:'center 13%'}}/></div><div className="hero-index">FIG. 001 — THE HUMAN IN THE LOOP</div><div className="hero-sticker">RESEARCH<br/>THINKING<br/><b>MAKING.</b></div><div className="hero-scan"/></div></div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"><i/></span><span>SCROLL IS THE INTERFACE ↓</span></div>
      </section>
      <div className="ticker"><div className="ticker-track">BUILD WITH INTENT <b>✳</b> QUESTION THE OUTPUT <b>✳</b> MAKE IT USEFUL <b>✳</b> BUILD WITH INTENT <b>✳</b> QUESTION THE OUTPUT <b>✳</b> MAKE IT USEFUL <b>✳</b></div></div>

      <section className="about-section section-pad" id="about"><div className="section-label" data-reveal><span>01 / ORIGIN STORY</span><span>THE PERSON BEHIND THE SYSTEMS</span></div><div className="about-grid"><div><p className="micro-label" data-reveal>NOT JUST THE OUTPUT. THE PROCESS.</p><h2 data-reveal>Curiosity is the<br/>starting point.<br/><em>Building is the proof.</em></h2></div><div className="about-copy" data-reveal><p>I&apos;m pursuing a B.Tech in Artificial Intelligence and Data Science at Sanjivani University, following a Diploma in Computer Technology. My work moves across machine learning, generative AI, retrieval systems and practical software.</p><p>At Ethara.AI, I worked with LLM post-training workflows — preparing data, writing prompts and manually reviewing generated responses. That experience sharpened my interest in how intelligent systems can become more useful, consistent and reliable. I am particularly interested in efficient deep learning, model quantization and compression, and experimental evaluation.</p><p>Outside technical work, I enjoy research communication and bringing people together through student leadership.</p><div className="about-stats"><span><b>8.16</b><small>CGPA / 10</small></span><span><b>91.49%</b><small>DIPLOMA AGGREGATE</small></span><span><b>2028</b><small>EXPECTED GRADUATION</small></span></div></div></div></section>

      <section className="journey-section" id="journey" ref={journey}><div className="journey-top"><span>02 / SELECTED PROJECTS</span><span>SCROLL TO PILOT THE JOURNEY ↘</span></div><div className="journey-track" ref={track}><div className="journey-panel journey-intro"><div className="panel-kicker">MK / FLIGHT LOG 001</div><div className="panel-big">Ideas are<br/><em>destinations.</em></div><p>Seven builds. Seven different questions. One continuous journey through intelligent systems.</p><div className="journey-coordinates">AI / ML / GEN AI / PRODUCT / SECURITY</div><div className="journey-hint">EACH STOP OPENS A DIFFERENT BUILD <span>↗</span></div><div className="scene-orb intro-orb"><Orbit size={94}/></div></div>
          {projects.map((project, i) => <article className={`journey-panel scene-${project.scene}`} key={project.number} data-hover="destination"><div className="panel-kicker">DESTINATION {project.number} / {project.category}</div><div className="scene-orb"><span>{['∿','⌘','◈','⌁','✳','↗','▧'][i]}</span><small>{['AUDIO SIGNAL','CODE GRAPH','EVALUATION','THREAT MAP','PLAY FIELD','CAREER PATH','VISION SYSTEM'][i]}</small></div><div className="panel-content"><span className="project-status">{project.status}</span><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>{project.github ? <a className="repo-link cursor-target" data-cursor-label="OPEN GITHUB" href={project.github} target="_blank" rel="noreferrer"><Github size={14}/> VIEW SOURCE ON GITHUB <ArrowUpRight size={13}/></a> : <span className="repo-placeholder">PRIVATE / IN DEVELOPMENT</span>}</div><div className="panel-bottom"><span>MAITREYEE KULKARNI</span><span>{project.number} / 07</span></div></article>)}
        </div><div className="journey-car-rail"><div className="rail-line"/><FlyingCar/></div><div className="journey-foot"><span>SCROLL PROGRESS = FLIGHT PATH</span><span>END OF ROUTE / BACK TO THE LAB</span></div></section>

      <section className="research-section section-pad" id="research"><div className="section-label" data-reveal><span>03 / RESEARCH & FIELD NOTES</span><span>QUESTIONS BEYOND THE SCREEN</span></div><div className="research-heading"><h2 data-reveal>Investigate.<br/><em>Then challenge.</em></h2><p data-reveal>Two research presentations at SEISM 2026 — one exploring contactless health monitoring, another exploring luminescent materials for road infrastructure.</p></div><div className="research-list"><article data-reveal><span>01 / SEISM 2026 · BEST PAPER AWARD</span><h3>Contactless Fever Detection System Using WiFi Doppler Signal Distortion for Intelligent Health Monitoring</h3><p>Contributed to the WiFi Doppler-based approach for contactless health monitoring.</p></article><article data-reveal><span>02 / SEISM 2026 · RESEARCH PRESENTATION</span><h3>Quantum-Dot Luminescent Coatings for Self-Illuminating Solar Roadways</h3><p>Presented research exploring luminescent materials for self-illuminating road infrastructure.</p></article></div>
        <div className="experience-block"><div className="micro-label" data-reveal>EXPERIENCE / FIELD LOG</div>{experience.map((item, i)=><article className="timeline-row" key={item.org} data-reveal><span>{item.date}</span><div><h3>{item.role}</h3><b>{item.org}</b><p>{item.detail}</p></div><span className="timeline-number">0{i+1}</span></article>)}</div>
      </section>

      <section className="awards-section section-pad" id="awards"><div className="section-label" data-reveal><span>04 / AWARDS & RECOGNITION</span><span>MILESTONES, MADE VISIBLE</span></div><div className="awards-heading"><div><p className="micro-label" data-reveal>RECOGNITION / SELECTED MOMENTS</p><h2 data-reveal>Work that<br/><em>made an impact.</em></h2></div><p data-reveal>A few moments that mark the journey — from presenting technical work and research to representing ideas on stage.</p></div><div className="recognition-gallery">
          <article className="recognition-card" data-reveal><div className="recognition-image"><Image src="/images/recognition-dipex-2025.jpeg" alt="DIPEX 2025 award presentation with the project team" fill sizes="(max-width: 760px) 90vw, 30vw" style={{objectFit:'cover',objectPosition:'center 45%'}}/></div><div className="recognition-meta"><span>01 / PROJECT RECOGNITION · 2025</span><b>DIPEX 2025 — WATI State-Level Award</b><p>Recognition for the AI Voice Detection Tool at the state-level project exhibition.</p></div></article>
          <article className="recognition-card" data-reveal><div className="recognition-image"><Image src="/images/recognition-seism-2026.jpeg" alt="SEISM 2026 conference award presentation at Sanjivani University" fill sizes="(max-width: 760px) 90vw, 30vw" style={{objectFit:'cover',objectPosition:'center 48%'}}/></div><div className="recognition-meta"><span>02 / RESEARCH RECOGNITION · 2026</span><b>SEISM 2026 — Best Paper Award</b><p>Recognition for the WiFi Doppler-based contactless health-monitoring research paper.</p></div></article>
          <article className="recognition-card" data-reveal><div className="recognition-image"><Image src="/images/recognition-elocution-2026.jpeg" alt="Elocution winner receiving a trophy at Sanjivani Navratrotsav 2026" fill sizes="(max-width: 760px) 90vw, 30vw" style={{objectFit:'cover',objectPosition:'center 43%'}}/></div><div className="recognition-meta"><span>03 / COMMUNICATION & CULTURE · 2026</span><b>Elocution Competition Winner</b><p>Sanjivani Navratrotsav 2026 — a recognition for public speaking and expression.</p></div></article>
        </div><div className="awards-strip" data-reveal><div><span>RECOGNITION / 04</span><b>NASA Hall of Fame</b><small>Vulnerability discovery recognition</small></div><div><span>RECOGNITION / 05</span><b>SpellBee International — Gold Medalist</b><small>Listed in research CV</small></div></div></section>

      <section className="leadership-section section-pad" id="leadership"><div className="section-label" data-reveal><span>05 / LEADERSHIP & COMMUNITY</span><span>PEOPLE ARE PART OF THE WORK</span></div><div className="leadership-grid"><div className="leadership-photo" data-reveal><Image src="/images/maitreyee-speaking.jpeg" alt="Maitreyee speaking at a university lectern" fill sizes="(max-width: 800px) 90vw, 42vw" style={{objectFit:'cover',objectPosition:'center 38%'}}/><span>FIG. 002 — IDEAS ARE MEANT TO BE SHARED</span></div><div className="leadership-copy"><p className="micro-label" data-reveal>ORGANISE / LEAD / ENABLE</p><h2 data-reveal>Technology is<br/>built by people.<br/><em>So is impact.</em></h2>{leadership.map(item=><div className="leadership-row" key={item.role+item.date} data-reveal><span>{item.date}</span><div><b>{item.role}</b><small>{item.org}</small></div><ArrowUpRight size={16}/></div>)}</div></div></section>

      <section className="education-section section-pad" id="education"><div className="section-label" data-reveal><span>06 / ACADEMIC FOUNDATION</span><span>THE PATH THAT BROUGHT ME HERE</span></div><div className="education-grid"><article className="education-card" data-reveal><span>2025 — 2028 / EXPECTED</span><h3>B.Tech. Artificial Intelligence & Data Science</h3><p>Sanjivani University</p><b>8.16 / 10 CGPA</b><small>Undergraduate · India</small></article><article className="education-card" data-reveal><span>2022 — 2025 / COMPLETED</span><h3>Diploma in Computer Technology</h3><p>Sanjivani K.B.P. Polytechnic</p><b>91.49% AGGREGATE</b><small>Diploma pathway to B.Tech.</small></article></div><p className="education-languages" data-reveal><b>LANGUAGES</b> English · Hindi · Marathi · Chinese (HSK Level 1)</p></section>

      <section className="skills-section section-pad" id="skills"><div className="section-label" data-reveal><span>07 / TECHNICAL RANGE</span><span>TOOLS ARE A MEANS, NOT THE POINT</span></div><div className="skills-heading"><h2 data-reveal>Learn the tools.<br/><em>Understand the system.</em></h2><p data-reveal>Technologies and concepts reflected in my academic work, internships and selected projects.</p></div><div className="skill-groups folder-skill-groups">{skills.map((group,i)=><div className="skill-group folder-skill-group" key={group.group} data-reveal><span>0{i+1} / {group.group}</span><FolderFloat items={group.items} label={group.group} sublabel={`${group.items.length} tools & concepts`} trigger="hover" closeOnSelect folderColor="#292b3a" frontColor="#3c4056" paperColor="#f4f2ff" itemColor="#f4f2ff" itemTextColor="#171827" labelColor="#f2f4ff" width={190} height={138} radius={13} spread={165} lift={23} tilt={7} flapAngle={32} restAngle={15} openDuration={500} stagger={42} bounce={0.28} /></div>)}</div></section>

      <section className="certifications-section section-pad" id="certifications"><div className="section-label" data-reveal><span>08 / VERIFIED LEARNING</span><span>SELECTED LICENSES & CERTIFICATIONS</span></div><div className="cert-heading"><div><p className="micro-label" data-reveal>LEARN / APPLY / KEEP GOING</p><h2 data-reveal>Proof of<br/><em>curiosity.</em></h2></div><p data-reveal>Certifications and learning credentials listed on my LinkedIn profile. Where LinkedIn exposes a credential ID but not a public direct certificate URL, the button opens my profile so the credential can be located there.</p></div><div className="cert-grid">{certifications.map((cert,i)=><article className="cert-card" key={cert.title} data-reveal><div className="cert-card-top"><span>0{i+1} / CREDENTIAL</span><span className="cert-mark">✳</span></div><h3>{cert.title}</h3><p className="cert-issuer">{cert.issuer} <span>·</span> {cert.date}</p><p className="cert-description">{cert.description}</p>{cert.credential && <p className="credential-id">CREDENTIAL ID <b>{cert.credential}</b></p>}<a className="cert-view cursor-target" data-cursor-label="VIEW CERTIFICATE" href={cert.link} target="_blank" rel="noreferrer">VIEW MY CERTIFICATE ON LINKEDIN <ArrowUpRight size={14}/></a></article>)}</div><p className="cert-note">Credential destinations currently point to the LinkedIn profile where the certifications are listed. Direct issuer verification URLs can replace these links when supplied or publicly available.</p></section>

      <section className="contact-section section-pad" id="contact"><div className="contact-topline" data-reveal><span>09 / OPEN CHANNEL</span><span>RESEARCH · COLLABORATION · BUILDING</span></div><div className="contact-content" data-reveal><p>HAVE A QUESTION / A PROBLEM / AN IDEA?</p><h2>Let&apos;s build<br/><em>what&apos;s next.</em></h2><a className="contact-button magnetic" data-magnetic="true" href="mailto:kulkarnimaitreyee10@gmail.com" >START A CONVERSATION <ArrowUpRight/></a></div><div className="contact-links"><a href="mailto:kulkarnimaitreyee10@gmail.com"><Mail size={16}/> EMAIL <span>kulkarnimaitreyee10@gmail.com</span><ArrowUpRight size={14}/></a><a href="https://github.com/maitreyeekulkarni02" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <span>maitreyeekulkarni02</span><ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/maitreyee-kulkarni-95461b28a" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <span>maitreyee-kulkarni</span><ArrowUpRight size={14}/></a></div><footer className="site-footer"><a className="wordmark" href="#top">MK<span> / 26</span></a><span>DESIGNED TO EXPLORE · BUILT TO EVOLVE</span><span>© 2026 MAITREYEE ANIL KULKARNI</span></footer></section>
    </main>
  </>;
}
