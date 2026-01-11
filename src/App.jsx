import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Sun, 
  Moon, 
  Code, 
  Database, 
  Cpu,
  ArrowRight,
  Sparkles,
  Zap,
  ArrowUpRight,
  Layers,
  Terminal,
  Globe,
  ChevronRight,
  BookOpen,
  Server,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

// --- Wrapper Components for Icons to prevent ReferenceErrors --- //
const LinkedinIcon = (props) => <Linkedin size={20} {...props} />;
const GithubIcon = (props) => <Github size={20} {...props} />;
const MailIcon = (props) => <Mail size={20} {...props} />;
const SunIcon = (props) => <Sun size={20} {...props} />;
const MoonIcon = (props) => <Moon size={20} {...props} />;
const ExternalLinkIcon = (props) => <ExternalLink size={20} {...props} />;

// --- Data --- //
const portfolioData = {
  name: "Siri Ammulu Lavu",
  phone: "+1 571-604-9579",
  taglineRoles: ["GRADUATE ENGINEER", "CLOUD ARCHITECT", "BACKEND DEVELOPER", "DEVOPS ENTHUSIAST"],
  about: "I am a Computer Science graduate specialized in engineering intelligent, scalable ecosystems. By bridging robust backend logic with cloud-native automation, I deliver measurable architectural impact. Currently an MS candidate at George Mason University, I am ready to transition my academic excellence into high-impact professional software engineering roles.",
  education: [
    { 
      degree: "Master of Science, Information Systems", 
      university: "George Mason University", 
      duration: "Expected May 2025", 
      location: "Fairfax, VA",
      coursework: [
        "Database Systems", "Discrete/Logic Structures", "Big Data Analytics", 
        "Cyber Security Fundamentals", "Rapid Prototyping", 
        "Systems Analysis & Design", "Cloud Computing Security", 
        "Software Project Management", "Web Engineering", 
        "Communication Networks"
      ]
    }
  ],
  skillGroups: [
    { title: "Programming", skills: ["Java", "Python", "C++", "C", "JavaScript", "TypeScript", "SQL"], icon: <Code size={20}/> },
    { title: "Frameworks", skills: ["Spring Boot", "Flask", "Node.js", "React.js", "Angular", "REST APIs"], icon: <Terminal size={20}/> },
    { title: "Cloud & DevOps", skills: ["AWS (EC2, S3, Lambda, RDS)", "Docker", "Jenkins", "Git", "GitHub", "CI/CD", "IaC"], icon: <Globe size={20}/> },
    { title: "Systems", skills: ["MySQL", "PostgreSQL", "NoSQL", "Microservices", "System Design"], icon: <Database size={20}/> }
  ],
  stats: [
    { value: 10, label: "Core Projects" },
    { value: 20, label: "Tech Proficiency" },
    { value: 2025, label: "Graduation Year" },
  ],
  projects: [
    { 
      title: "Spotify Data Pipeline on AWS", 
      tech: "AWS Lambda, Spark, Glue, Airflow, Snowflake",
      description: "A serverless data extraction layer using AWS Lambda to retrieve and pre-process real-time Spotify data. Implemented continuous loading via Snowpipe.",
      bullets: [
        "Built a serverless data extraction layer using AWS Lambda for real-time Spotify data retrieval.",
        "Engineered transformation workflows with Apache Spark and AWS Glue for dataset cleaning.",
        "Automated complex ETL processes using Dockerized Airflow containers.",
        "Enabled real-time analytics by integrating Snowpipe for continuous Snowflake loading."
      ],
      tags: ["AWS", "ETL", "Cloud"]
    },
    { 
      title: "University Virtual Assistant", 
      tech: "Python, Flask, GPT API, BeautifulSoup",
      description: "Full-stack chatbot assisting students with real-time course, event, and housing queries using intelligent NLP processing.",
      bullets: [
        "Developed a full-stack chatbot utilizing Flask and PostgreSQL for university query handling.",
        "Scraped web data using BeautifulSoup to maintain an up-to-date knowledge base.",
        "Integrated GPT-based NLP for conversational query handling and dynamic user interactions.",
        "Designed and implemented RESTful APIs for seamless frontend-backend communication."
      ],
      tags: ["AI", "Python", "Full-Stack"] 
    },
    { 
      title: "Student Survey Application", 
      tech: "Angular, Spring Boot, MySQL, JPA",
      description: "End-to-end web application for survey management featuring a dynamic component-based UI and secure RESTful backend.",
      bullets: [
        "Developed a complete CRUD application enabling full lifecycle survey management.",
        "Built a component-based frontend with Angular featuring routing and form validation.",
        "Implemented secure backend services using Spring Boot and Spring Data JPA.",
        "Utilized MySQL for persistent data storage and listing management."
      ],
      tags: ["Angular", "Spring Boot", "CRUD"]
    }
  ],
  contact: {
    email: "siriammuluv@gmail.com",
    linkedin: "https://www.linkedin.com/in/siriammulu21/",
    github: "https://github.com/siriammulu21"
  }
};

// --- Hooks --- //
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, options);
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [options]);
  return [ref, isVisible];
};

const useCountUp = (end, isVisible, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (isVisible) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [isVisible, end, duration]);
  return count;
};

// --- Sub-components --- //
const ScrollProgressBar = () => {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const winScroll = window.pageYOffset || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScroll((winScroll / height) * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="fixed top-0 left-0 h-1 bg-blue-600 z-[100] transition-all duration-150" style={{ width: `${scroll}%` }} />;
};

const Typewriter = ({ roles }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  useEffect(() => {
    if (subIndex === roles[index].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 2000);
    } else if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
    }
    const timeout = setTimeout(() => {
      setText(roles[index].substring(0, subIndex));
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, roles]);
  return (
    <span className="font-black tracking-tighter uppercase italic">
      {text}<span className="animate-pulse text-blue-600">_</span>
    </span>
  );
};

const StatItem = ({ value, label, delay }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });
  const count = useCountUp(value, isVisible);
  return (
    <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: delay }}>
      <h3 className="text-5xl md:text-7xl font-black text-blue-600 dark:text-blue-500 font-grotesk italic tracking-tighter leading-none">{count}{label === "Graduation Year" ? "" : "+"}</h3>
      <p className="text-zinc-500 dark:text-zinc-400 mt-2 font-black uppercase tracking-widest text-[10px]">{label}</p>
    </div>
  );
};

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 backdrop-blur-2xl bg-black/80 text-left overflow-y-auto" onClick={onClose}>
      <div className="bg-white dark:bg-[#0a0a0a] w-full max-w-5xl rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 p-8 sm:p-12 animate-modal-in shadow-2xl relative my-10" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-12 sticky top-0 bg-white dark:bg-[#0a0a0a] py-4 z-10 border-b border-zinc-100 dark:border-zinc-900">
          <div>
            <h2 className="text-3xl font-black font-grotesk text-zinc-900 dark:text-white uppercase italic tracking-tighter leading-none">Professional Resume</h2>
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 mt-1">{portfolioData.name} | Class of 2025</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"><svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1 space-y-12">
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6 leading-none">Contact</h3>
              <div className="space-y-3">
                <p className="text-sm font-bold dark:text-zinc-300 flex items-center gap-2 text-wrap break-all"><MailIcon className="text-blue-600 flex-shrink-0"/> {portfolioData.contact.email}</p>
                <p className="text-sm font-bold dark:text-zinc-300 flex items-center gap-2"><Phone size={14} className="text-blue-600 flex-shrink-0"/> {portfolioData.phone}</p>
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6 leading-none">Technical Core</h3>
              <div className="space-y-4">
                {portfolioData.skillGroups.map((group, i) => (
                  <div key={i}>
                    <p className="text-[9px] font-black uppercase text-zinc-400 mb-2">{group.title}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 rounded text-[9px] font-bold text-zinc-600 dark:text-zinc-400">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6 leading-none">Education</h3>
              <div className="space-y-8">
                {portfolioData.education.map((edu, i) => (
                  <div key={i}>
                    <h4 className="text-lg font-black dark:text-white uppercase italic leading-tight">{edu.degree}</h4>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1 leading-none">{edu.university}</p>
                    <p className="text-[10px] text-blue-600 font-black uppercase mt-1 leading-none">{edu.duration}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-2 space-y-12">
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-8 leading-none">Project Experience</h3>
              <div className="space-y-12">
                {portfolioData.projects.map((proj, i) => (
                  <div key={i} className="relative pl-8 border-l border-zinc-200 dark:border-zinc-800">
                    <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-blue-600 rounded-full" />
                    <h4 className="text-xl font-black dark:text-white uppercase italic tracking-tight leading-none">{proj.title}</h4>
                    <p className="text-blue-600 font-bold text-[10px] my-3 uppercase tracking-tighter leading-none">{proj.tech}</p>
                    <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                      {proj.bullets.map((bullet, bi) => (
                        <li key={bi}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ onNavClick, isDarkMode, toggleDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className={`container mx-auto max-w-7xl flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-white/80 dark:bg-zinc-950/70 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl px-8 py-3 shadow-2xl' : 'bg-transparent'}`}>
        <h1 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white cursor-pointer uppercase italic leading-none" onClick={() => onNavClick('home')}>
          SIRI<span className="text-blue-600">.</span>LAVU
        </h1>
        <nav className="hidden md:flex items-center space-x-2">
          {["About", "Skills", "Projects", "Contact"].map(item => (
            <button key={item} onClick={() => onNavClick(item.toLowerCase())} className="px-5 py-2 text-[11px] font-black uppercase tracking-widest text-zinc-500 hover:text-blue-600 transition-all rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900">
              {item}
            </button>
          ))}
          <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-800 mx-4" />
          <button onClick={toggleDarkMode} className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:scale-110 active:scale-95 transition-all text-zinc-400">
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>
      </div>
    </header>
  );
};

const Hero = ({ onNavClick, onViewResume }) => (
  <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent opacity-50" />
    <div className="text-center max-w-6xl mx-auto relative z-10">
      <div className="inline-flex items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2 rounded-full mb-12 shadow-sm">
        <span className="relative flex h-2 w-2 mr-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span></span>
        <span className="text-[9px] uppercase tracking-[0.3em] font-black text-zinc-500 leading-none">Graduate Candidate 2025</span>
      </div>
      <div className="mb-10 inline-block px-10 py-8 bg-white dark:bg-[#0a0a0a] border border-zinc-200 dark:border-zinc-800 rounded-[3rem] shadow-2xl relative">
        <h1 className="text-2xl md:text-5xl font-mono text-zinc-800 dark:text-zinc-200 leading-tight">
          <span className="text-purple-500 opacity-80 italic">introduce</span><span className="text-zinc-400">(</span>
          <span className="text-blue-600">"I am <span className="text-blue-500 font-black italic leading-none">Graduate {portfolioData.name}</span>"</span><span className="text-zinc-400">);</span>
        </h1>
      </div>
      <h2 className="text-4xl md:text-[6.5rem] font-black text-zinc-900 dark:text-white mb-10 min-h-[1.5em] tracking-[-0.05em] leading-[0.8] uppercase italic">
        <Typewriter roles={portfolioData.taglineRoles} />
      </h2>
      <p className="text-zinc-500 dark:text-zinc-400 mb-14 max-w-2xl mx-auto text-lg md:text-xl font-medium tracking-tight leading-relaxed transition-colors uppercase opacity-80">
        Ready to transition academic excellence into high-impact software engineering roles.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <button onClick={() => onNavClick('contact')} className="w-full sm:w-72 py-5 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-600/40 hover:scale-[1.03] active:scale-95 transition-all text-[11px] uppercase tracking-[0.3em] italic leading-none">Open to Roles</button>
        <button onClick={onViewResume} className="w-full sm:w-72 py-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-black rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all text-[11px] uppercase tracking-[0.3em] leading-none">Portfolio Deep-Dive</button>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section id="stats" className="py-32 border-y border-zinc-200 dark:border-zinc-900 transition-colors bg-white dark:bg-black/40">
    <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
      {portfolioData.stats.map((stat, idx) => (
        <StatItem key={idx} value={stat.value} label={stat.label} delay={`${idx * 200}ms`} />
      ))}
    </div>
  </section>
);

const About = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });
  const [isBioView, setIsBioView] = useState(true);
  return (
    <section id="about" ref={ref} className="py-32 relative px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className={`flex flex-col lg:flex-row items-center justify-between mb-24 gap-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-left max-w-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-blue-600 mb-4 italic leading-none">01. Profile</h2>
            <h3 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase italic leading-none">Intellectual Core</h3>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-[1.5rem] flex items-center relative border border-zinc-200 dark:border-zinc-800 w-fit">
            <div className={`absolute h-[calc(100%-16px)] w-[calc(50%-8px)] bg-white dark:bg-blue-600 rounded-xl transition-all duration-500 shadow-xl ${isBioView ? 'translate-x-0' : 'translate-x-full'}`} />
            <button onClick={() => setIsBioView(true)} className={`relative z-10 px-10 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${isBioView ? 'text-blue-600 dark:text-white' : 'text-zinc-500'}`}>Graduate Bio</button>
            <button onClick={() => setIsBioView(false)} className={`relative z-10 px-10 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${!isBioView ? 'text-blue-600 dark:text-white' : 'text-zinc-500'}`}>Curriculum</button>
          </div>
        </div>
        <div className={`relative min-h-[400px] transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex w-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(${isBioView ? '0%' : '-100%'})` }}>
            <div className="w-full flex-shrink-0 pr-0 md:pr-4">
              <div className="bg-white dark:bg-zinc-900/50 backdrop-blur-3xl border border-zinc-200 dark:border-zinc-800 p-12 md:p-20 rounded-[3.5rem] text-left shadow-2xl relative min-h-[400px]">
                <p className="text-2xl md:text-5xl font-black text-zinc-400 dark:text-zinc-500 leading-tight tracking-tighter italic uppercase">
                  <span className="text-zinc-900 dark:text-white">"I AM A GRADUATE</span> 
                   specialized in scaling systems and architecting distributed backend logic for the modern tech landscape."
                </p>
                <p className="mt-10 text-lg md:text-xl font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-3xl lowercase">
                  {portfolioData.about}
                </p>
              </div>
            </div>
            <div className="w-full flex-shrink-0 pl-0 md:pl-4">
              <div className="bg-white dark:bg-zinc-900/50 backdrop-blur-3xl border border-zinc-200 dark:border-zinc-800 p-12 md:p-20 rounded-[3.5rem] text-left shadow-2xl min-h-[400px]">
                <div className="grid sm:grid-cols-1 gap-16">
                  {portfolioData.education.map((edu, idx) => (
                    <div key={idx} className="space-y-4 border-l-2 border-blue-600/30 pl-8 group">
                      <span className="text-[10px] font-black text-blue-600 tracking-widest uppercase italic leading-none">{edu.duration}</span>
                      <h4 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase italic group-hover:text-blue-600 transition-colors leading-none">{edu.degree}</h4>
                      <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest leading-none">{edu.university}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  return (
    <section id="skills" ref={ref} className="py-32 px-6 bg-zinc-50 dark:bg-transparent">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-24 text-left">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-blue-600 mb-4 italic leading-none">02. Stack</h2>
          <h3 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase italic leading-none">Professional Toolkit</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioData.skillGroups.slice(0, 4).map((group, idx) => (
            <div key={idx} className={`p-10 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] shadow-sm transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${idx * 150}ms` }}>
              <div className="mb-8 p-5 bg-blue-50 dark:bg-blue-600/10 rounded-2xl inline-block text-blue-600">{group.icon}</div>
              <h4 className="text-xl font-black text-zinc-900 dark:text-white tracking-widest leading-none uppercase italic mb-8 leading-none">{group.title}</h4>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map(s => (
                  <span key={s} className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 rounded-lg uppercase tracking-wider leading-none">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className="container mx-auto max-w-7xl text-left">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="text-left">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-blue-600 mb-4 italic leading-none">03. Repos</h2>
            <h3 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase italic leading-none">Case Studies</h3>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 pb-4 border-b border-zinc-200 dark:border-zinc-800 leading-none">
            Selected Works Vol. 01
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioData.projects.map((project, idx) => (
            <div key={idx} onClick={() => setSelectedProject(project)} className={`group bg-white dark:bg-zinc-900 p-10 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl cursor-pointer flex flex-col justify-between h-[450px] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${idx * 200}ms` }}>
              <div className="space-y-6">
                <span className="text-[9px] font-black uppercase text-blue-600 tracking-[0.4em] block leading-none">SAMP_0{idx + 1}</span>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white group-hover:text-blue-600 transition-colors tracking-tighter uppercase italic leading-tight">{project.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 line-clamp-4 font-medium text-base leading-relaxed">{project.description}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 2).map(t => (
                    <span key={t} className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 text-[8px] font-black uppercase tracking-widest text-zinc-400 rounded-md border border-zinc-200 dark:border-zinc-700 leading-none">{t}</span>
                  ))}
                </div>
                <div className="text-blue-600"><ExternalLinkIcon /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl bg-black/80 text-left animate-fade-in" onClick={() => setSelectedProject(null)}>
          <div className="bg-white dark:bg-[#0a0a0a] w-full max-w-3xl rounded-[3rem] p-12 md:p-16 shadow-2xl border border-zinc-200 dark:border-zinc-800 animate-modal-in relative overflow-y-auto max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedProject(null)} className="absolute top-10 right-10 p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"><svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] mb-6 block italic leading-none">Detailed Review</span>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6 tracking-tighter uppercase italic leading-none">{selectedProject.title}</h3>
            <p className="text-blue-600 font-black text-[10px] mb-8 uppercase tracking-tighter leading-none">{selectedProject.tech}</p>
            <ul className="space-y-4 mb-10">
              {selectedProject.bullets.map((b, i) => (
                <li key={i} className="text-lg text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">• {b}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {selectedProject.tags.map(tag => (
                <span key={tag} className="px-5 py-2 bg-blue-600/10 text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest leading-none">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const Contact = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    
    const { name, email, message } = formData;
    const subject = encodeURIComponent(`New Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setIsSending(false);
    }, 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-48 px-6 text-left">
      <div className="container mx-auto max-w-7xl grid lg:grid-cols-12 gap-24 items-center">
        <div className={`lg:col-span-5 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-30px]'}`}>
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-blue-600 mb-4 italic leading-none">04. Connection</h2>
          <h3 className="text-6xl md:text-8xl font-black text-zinc-900 dark:text-white mb-10 tracking-tighter uppercase italic leading-none">Initiate <br /> Protocol</h3>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed mb-12 font-medium max-w-md transition-colors">Available for Full-Stack, Cloud, and Backend Engineering roles starting in 2025.</p>
          <div className="space-y-6">
            <a href={`mailto:${portfolioData.contact.email}`} className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm"><MailIcon /></div>
              <span className="text-sm font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 transition-colors leading-none">{portfolioData.contact.email}</span>
            </a>
          </div>
        </div>
        <div className={`lg:col-span-7 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[30px]'}`}>
          <div className="p-12 md:p-16 bg-white dark:bg-zinc-900 rounded-[3.5rem] shadow-2xl border border-zinc-200 dark:border-zinc-800 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/10 transition-colors pointer-events-none" />
            <form className="space-y-12 relative z-10" onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1 leading-none">Full Identity</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-blue-600 transition-colors text-lg font-bold leading-none dark:text-white" 
                    placeholder="Siri Ammulu" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1 leading-none">Transmission Channel</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-blue-600 transition-colors text-lg font-bold leading-none dark:text-white" 
                    placeholder="siri@domain.com" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1 leading-none">The Objective</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-blue-600 transition-colors text-lg font-bold resize-none leading-relaxed dark:text-white" 
                  rows="3" 
                  placeholder="Tell me about your project mission..." 
                />
              </div>
              <button 
                type="submit"
                className="w-full py-6 bg-blue-600 text-white font-black rounded-3xl hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-blue-600/30 uppercase tracking-[0.4em] text-xs italic text-center leading-none"
              >
                {isSending ? "Opening Mail Client..." : "Dispatch Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- App --- //
export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const handleNavClick = (section) => {
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#fcfcfc] dark:bg-[#050505] transition-colors duration-700 font-inter text-zinc-800 dark:text-zinc-200 min-h-screen selection:bg-blue-600 selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&family=Space+Grotesk:wght@700;900&display=swap');
        .font-inter { font-family: 'Inter', sans-serif; }
        .font-grotesk { font-family: 'Space Grotesk', sans-serif; }
        @keyframes modal-in { from { opacity: 0; transform: scale(0.95) translateY(40px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .animate-modal-in { animation: modal-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      `}</style>

      <ScrollProgressBar />
      <Header onNavClick={handleNavClick} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />
      
      <main>
        <Hero onNavClick={handleNavClick} onViewResume={() => setIsResumeOpen(true)} />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="py-32 border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-black transition-colors">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center text-zinc-400">
          <div className="font-black text-zinc-200 dark:text-zinc-900 text-9xl mb-12 md:mb-0 uppercase tracking-tighter select-none italic leading-none transition-colors">SL</div>
          <div className="text-center md:text-right space-y-8">
            <div className="flex space-x-8 justify-center md:justify-end text-zinc-400 dark:text-zinc-500 transition-colors">
               <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors"><LinkedinIcon /></a>
               <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors"><GithubIcon /></a>
               <a href={`mailto:${portfolioData.contact.email}`} className="hover:text-blue-600 transition-colors"><MailIcon /></a>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] leading-none transition-colors">© {new Date().getFullYear()} Siri Ammulu Lavu • Fairfax, Virginia</p>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}