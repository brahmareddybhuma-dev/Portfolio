import React, { useEffect, useRef, useState } from 'react';
import profileImage from '../images/profile.jpg';
import computershareImage from '../images/computershare.png';
import pageIndustriesImage from '../images/page-industries.png';
import revalsysImage from '../images/revalsys.webp';
import tcsImage from '../images/tcs.png';
import ustDellImage from '../images/ust-dell.png';
import virtusaImage from '../images/virtusa.svg';
import yanfengImage from '../images/yanfeng.png';

const experience = [
  {
    dates: ['18 Nov 2024', 'Present'],
    title: 'Lead Software Engineer | Virtusa Consulting Services Private Ltd.',
    brands: [
      { src: virtusaImage, alt: 'Virtusa Consulting Services', className: 'virtusa-brand' },
      { src: computershareImage, alt: 'Computershare — People, Trust, Progress', className: 'computershare-brand' },
    ],
    brandLabel: 'Virtusa and Computershare',
    details: <><strong>Client:</strong> Computershare Limited (Hong Kong) | <strong>Domain:</strong> Financial Services / Trading</>,
    points: [
      'Leading the design and development of enterprise-grade user security management applications',
      'Architected secure authentication, authorization, and role-based access across financial applications',
      'Implemented MFA and SSO solutions to enhance application security',
      'Developed and integrated REST APIs for secure data exchange and audit logging',
      'Optimized login performance, reducing latency by 30% and improving reliability',
      'Collaborating with global stakeholders to deliver regulatory-compliant solutions',
      'Mentoring team members and supporting Agile delivery processes',
    ],
    project: 'Computershare HK USM (User Security Management)',
    stack: '.NET Core, .NET 8/9/10, C#, SQL Server, REST APIs, MFA, SSO, GitHub, Blazor',
  },
  {
    dates: ['03 Nov 2023', '11 Nov 2024'],
    title: 'Lead 1 - Software Engineering | UST Global',
    brands: [{ src: ustDellImage, alt: 'UST and Dell', className: 'ust-brand' }],
    brandLabel: 'UST and Dell',
    details: <><strong>Client:</strong> Dell International Services India Private Limited | <strong>Project:</strong> Castle Unified Hierarchy | <strong>Domain:</strong> Enterprise Data Management</>,
    points: [
      'Led development of customer-address hierarchies for global and domestic business operations',
      'Integrated source and destination systems through RabbitMQ and scheduled Control-M batch processing',
      'Supported PCF ingestion jobs to build customer hierarchies from DCN, BUID, ADID, MDMID, and UCID data',
      'Handled requirements, estimates, design, development, demos, deployment, and release planning with client teams',
      'Prepared requirements and estimation documents and resolved production issues',
    ],
    stack: 'ASP.NET Core, C#, SQL Server, RabbitMQ, Control-M, GitHub',
  },
  {
    dates: ['04 Oct 2021', '31 Oct 2023'],
    title: 'Systems Engineer | Tata Consultancy Services (TCS)',
    brands: [
      { src: tcsImage, alt: 'Tata Consultancy Services', className: 'tcs-brand' },
      { src: yanfengImage, alt: 'Yanfeng Automotive Interiors Systems', className: 'yanfeng-brand' },
    ],
    brandLabel: 'Tata Consultancy Services and Yanfeng',
    details: <><strong>Client:</strong> Yanfeng Automotive Interiors Systems Co., Ltd. | <strong>Project:</strong> MIS Dashboard | <strong>Domain:</strong> Manufacturing | <strong>Sites:</strong> Queretaro, McCalla, Mississauga, Louisville, Frenchtown, Ramos</>,
    points: [
      'Developed real-time dashboards to track manufacturing KPIs, hourly results, and production-line efficiency',
      'Gathered stakeholder requirements and delivered business-critical features',
      'Built responsive user interfaces with Blazor and .NET for operational data visualization',
      'Supported the full delivery lifecycle, including development, testing, deployment, and production support',
      'Contributed to sprint planning, estimation, release management, and client interactions',
    ],
    stack: 'Blazor, ASP.NET Core, C#, SQL Server, Entity Framework Core',
  },
  {
    dates: ['01 Mar 2018', '30 Sep 2021'],
    title: 'Dot Net Developer | Revalsys Technologies India Private Limited',
    brands: [
      { src: revalsysImage, alt: 'Revalsys Technologies', className: 'revalsys-brand' },
      { src: pageIndustriesImage, alt: 'Page Industries, Jockey and Speedo', className: 'retail-brand' },
    ],
    brandLabel: 'Revalsys Technologies, Page Industries, Jockey and Speedo',
    details: <><strong>Client:</strong> Page Industries (Jockey &amp; Speedo) | <strong>Project:</strong> Jockey/Speedo E-Commerce Applications | <strong>Domain:</strong> E-Commerce</>,
    points: [
      'Developed customer-facing and administration features for large-scale e-commerce applications',
      'Implemented payment gateway integrations, shopping cart offers, and product bulk upload',
      'Built Order Management, Product Management, and CRM complaint-management modules',
      'Integrated e-commerce and SAP order workflows through WCF services',
      'Automated marketplace order synchronization and processing through third-party APIs',
      'Coordinated development, UAT, and production releases and deployments',
    ],
    stack: 'ASP.NET, C#, WCF, SQL Server, SAP Integration, JavaScript, jQuery',
  },
];

const projects = [
  {
    icon: 'fa-shield-halved',
    title: 'Computershare HK USM',
    meta: 'Financial Services · Voyager Developer · Nov 2024–Present',
    summary: 'Secure User Security Management platform centralizing authentication, authorization, and role-based access across financial applications.',
    points: ['Built core modules with ASP.NET Core, C#, and SQL Server.', 'Delivered MFA, SSO, API integrations, and audit logging; optimized login latency by 30%.'],
  },
  {
    icon: 'fa-diagram-project',
    title: 'Castle Hierarchy',
    meta: 'Dell Hierarchy · Lead 1 Developer · Nov 2023–Nov 2024',
    summary: 'Customer-address hierarchy solution supporting global and domestic Dell sales operations.',
    points: ['Synchronized source and destination data using RabbitMQ and Control-M batch processing.', 'Supported PCF ingestion jobs for DCN, BUID, ADID, MDMID, and UCID hierarchies.'],
  },
  {
    icon: 'fa-chart-line',
    title: 'MIS Dashboard',
    meta: 'Manufacturing · Developer · Oct 2021–Oct 2023',
    summary: 'Real-time production visibility for operators, team leaders, supervisors, and staff.',
    points: ['Surfaced hourly results, production KPIs, and production-line status against plan.', 'Built responsive Blazor and .NET interfaces to help teams respond to deviations.'],
  },
  {
    icon: 'fa-cart-shopping',
    title: 'Jockey / Speedo E-Commerce',
    meta: 'E-Commerce · Developer · Mar 2018–Sep 2021',
    summary: 'Customer, administration, CRM, and integration features across the e-commerce platform.',
    points: ['Delivered payment/cart offers, order management, product bulk upload, and complaint management.', 'Connected SAP through WCF and automated marketplace order processing through third-party APIs.'],
  },
];

const skillGroups = [
  { title: 'Backend Technologies', items: ['ASP.NET Core', '.NET 6–10', 'ASP.NET MVC & Web Forms', 'C#', 'Web API', 'WCF', 'Entity Framework Core', 'LINQ', 'ADO.NET', 'Windows Services', 'SignalR'] },
  { title: 'Frontend', items: ['Blazor Server & WebAssembly', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX'] },
  { title: 'Database Technologies', items: ['SQL Server', 'Oracle 19c', 'Stored Procedures', 'SQL Server 2008 R2, 2012, 2014, 2022', 'SQL Query Optimization', 'Views & Triggers', 'Functions & Indexing'] },
  { title: 'Architecture & Integration', items: ['N-tier, OOP, SOLID & Design Patterns', 'Dependency Injection & Repository Pattern', 'Authentication, Authorization, MFA, SSO & RBAC', 'REST API & Third-Party Integration', 'RabbitMQ, SAP & Data Synchronization'] },
  { title: 'DevOps & Version Control', items: ['GitHub, GitHub Copilot', 'Azure DevOps, TFS & VSS', 'CI/CD Concepts & IIS Deployment'] },
  { title: 'Development Tools', items: ['Visual Studio 2017, 2019 & 2022', 'SQL Server Management Studio', 'Oracle SQL Developer & Postman'] },
  { title: 'Delivery & Leadership', items: ['Agile Scrum, SDLC & Requirements Analysis', 'Sprint Planning, Estimation & Release Management', 'Code Reviews, Production Support & Incident Resolution', 'Team Mentoring, Client & Stakeholder Management'] },
  { title: 'Domain Expertise', items: ['Financial Services, Trading & Wealth Management', 'E-Commerce, Manufacturing & Enterprise Applications'] },
];

const introLines = [
  'I’m Brahma Reddy Bhuma, a Lead Software Engineer and Technical Lead.',
  'I have over eight years of experience building enterprise software with .NET.',
  'I focus on secure applications, thoughtful architecture, and dependable delivery.',
  'I enjoy mentoring teams and turning complex challenges into practical solutions.',
  'Let’s build what’s next.',
];
const defaultCaption = 'Thoughtful engineering. Measurable impact.';

function Navigation() {
  return (
    <nav className="top-nav" aria-label="Primary navigation">
      <a className="nav-brand" href="#top" aria-label="Go to top"><span>BR</span></a>
      <div className="nav-links">
        <a href="#intro">Introduction</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a>
      </div>
      <a className="nav-cta" href="mailto:brahmareddybhuma5@gmail.com"><span>Get in touch</span><i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero-section" id="top">
      <div className="container-fluid hero-content">
        <div className="row align-items-center">
          <div className="col-lg-8 profile-column">
            <div className="profile-area">
              <div className="profile-photo-wrap">
                <img src={profileImage} className="profile-img" alt="Portrait of Brahma Reddy Bhuma" />
                <span className="availability-dot" aria-label="Available for opportunities" />
              </div>
              <div className="profile-text">
                <p className="eyebrow">Lead Software Engineer</p>
                <h1>Brahma Reddy<br /><strong>Bhuma.</strong></h1>
                <p className="hero-summary">Technical leader building secure, scalable enterprise products across financial services, manufacturing and e-commerce.</p>
                <div className="hero-actions">
                  <a className="primary-action" href="#experience">View experience <i className="fa-solid fa-arrow-down" aria-hidden="true" /></a>
                  <a className="secondary-action" href="https://www.linkedin.com/in/brahma-reddy-bhuma-586496152/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin" aria-hidden="true" /> LinkedIn</a>
                  <a className="secondary-action resume-action" href={`${import.meta.env.BASE_URL}Brahma-Reddy-Bhuma-Resume.pdf`} download="Brahma-Reddy-Bhuma-Resume.pdf"><i className="fa-solid fa-download" aria-hidden="true" /> Download resume</a>
                </div>
                <div className="contact-info">
                  <a href="mailto:brahmareddybhuma5@gmail.com"><i className="fa-solid fa-envelope" aria-hidden="true" /><span>brahmareddybhuma5@gmail.com</span></a>
                  <a href="tel:+918466031466"><i className="fa-solid fa-phone" aria-hidden="true" /><span>+91 8466031466</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 hero-stat-column">
            <div className="hero-stat"><span className="stat-number">8.9</span><span className="stat-plus">+</span><p>Years of<br />engineering experience</p></div>
            <div className="hero-tech"><span className="hero-tech-featured">.NET Core</span><span className="hero-tech-featured">.NET 8/9/10</span><span>Blazor</span><span>Azure</span><span>SQL</span></div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Introduction() {
  const [caption, setCaption] = useState(defaultCaption);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const playingRef = useRef(false);

  useEffect(() => () => {
    playingRef.current = false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const stop = (message = defaultCaption) => {
    playingRef.current = false;
    setPlaying(false);
    setCaption(message);
  };

  const speakLine = (index, voice) => {
    if (!playingRef.current) return;
    if (index >= introLines.length) {
      stop();
      return;
    }
    setCaption(introLines[index]);
    const utterance = new SpeechSynthesisUtterance(introLines[index]);
    utterance.lang = voice?.lang || 'en-IN';
    utterance.pitch = 0.88;
    utterance.rate = 0.92;
    utterance.volume = 1;
    if (voice) utterance.voice = voice;
    utterance.onend = () => speakLine(index + 1, voice);
    utterance.onerror = () => {
      if (playingRef.current) stop('Voice playback failed. Check your browser’s speech settings and try again.');
    };
    window.speechSynthesis.speak(utterance);
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      stop('Spoken introductions are not supported by this browser.');
      return;
    }
    if (playingRef.current) {
      window.speechSynthesis.cancel();
      stop();
      setHasPlayed(false);
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    const englishVoices = voices.filter((voice) => /^en(-|$)/i.test(voice.lang));
    const voice = englishVoices.find((item) => /\b(male|guy|david|mark|daniel|alex|james|ravi|prabhat|rishi)\b/i.test(item.name))
      || englishVoices.find((item) => /^en-IN$/i.test(item.lang))
      || englishVoices[0];
    playingRef.current = true;
    setPlaying(true);
    setHasPlayed(true);
    speakLine(0, voice);
  };

  return (
    <section className="intro-section" id="intro" aria-labelledby="intro-title">
      <div className="intro-layout">
        <div className={`intro-visual${playing ? ' is-playing' : ''}`}>
          <img src={profileImage} alt="Portrait of Brahma Reddy Bhuma" />
          <span className="intro-frame-mark" aria-hidden="true">BR / 01</span>
          <span className="intro-caption" aria-live="polite">{caption}</span>
          <button className="intro-play" type="button" onClick={toggleSpeech} aria-pressed={playing}>
            <i className={`fa-solid ${playing ? 'fa-stop' : 'fa-volume-high'}`} aria-hidden="true" />
            <span>{playing ? 'Stop introduction' : hasPlayed ? 'Replay spoken introduction' : 'Play spoken introduction'}</span>
          </button>
        </div>
        <div className="intro-copy">
          <p className="section-kicker">Spoken introduction <span>— about 20 sec</span></p>
          <h2 id="intro-title">Good work starts<br />with <em>good people.</em></h2>
          <p>Get to know my approach to building dependable software, growing strong teams, and solving meaningful problems.</p>
          <a href="#experience">Explore my work <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    ['fa-briefcase', '8.9+', 'Years Experience'],
    ['fa-gears', 'Technical', 'Leadership'],
    ['fa-building', 'Enterprise', 'Applications'],
    ['fa-shield-halved', 'Security Focused', 'Solutions'],
    ['fa-globe', 'Multiple', 'Domains'],
    ['fa-users', 'Team Mentorship', '& Collaboration'],
  ];
  return (
    <section className="highlights-section py-4" aria-label="Career highlights">
      <div className="container-fluid resume-container"><div className="row text-center">
        {items.map(([icon, title, caption]) => <div className="col-md highlight-item" key={title}><i className={`fa-solid ${icon}`} aria-hidden="true" /><h3>{title}</h3><p>{caption}</p></div>)}
        <blockquote className="highlight-quote"><i className="fa-solid fa-quote-left" aria-hidden="true" /><p>Turning ideas into scalable, secure and impactful solutions.</p></blockquote>
      </div></div>
    </section>
  );
}

function InfoCard({ title, children, className = '' }) {
  return <section className={`card custom-card ${className}`}><div className="card-header">{title}</div><div className="card-body">{children}</div></section>;
}

function SummaryColumn() {
  const competencies = [
    ['Technical Leadership', 'Solution Design & Architecture', 'Client & Stakeholder Management', 'ASP.NET Core & Blazor Development', 'REST API Development & Integration'],
    ['Database Design & Optimization', 'Agile & Scrum Methodologies', 'Team Mentoring & Code Reviews', 'Release & Deployment Management', 'Production Support & Incident Resolution'],
  ];
  return (
    <div className="col-lg-3">
      <InfoCard title="Career Objective">
        To contribute as a Technical Lead in a growth-oriented organization by applying 8+ years of .NET expertise to enterprise application development, team mentorship, and impactful technology solutions.
      </InfoCard>
      <InfoCard title="Profile Summary" className="mt-4"><ul>
        <li>8.9+ years designing and delivering enterprise-scale applications</li>
        <li>Expertise in ASP.NET Core, Blazor, C#, Web API, WCF, and Entity Framework Core</li>
        <li>Experience in financial services, trading, wealth management, e-commerce, and manufacturing</li>
        <li>Security-focused applications, MFA, SSO, and third-party integrations</li>
        <li>Hands-on REST API, messaging, and microservices development</li>
        <li>Technical leadership, mentoring, sprint planning, and client collaboration</li>
      </ul></InfoCard>
      <InfoCard title="Core Competencies" className="mt-4"><div className="row">{competencies.map((list, index) => <div className="col-6" key={index}><ul>{list.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div></InfoCard>
      <InfoCard title="Education" className="mt-4"><strong>B.Tech, Computer Science and Engineering</strong><p className="education-details">Prakasam Engineering College (JNTUK)<br />2012–2016 · Kandukur, Andhra Pradesh</p></InfoCard>
    </div>
  );
}

function ExperienceTimeline() {
  return (
    <section className="experience-section" id="experience">
      <h2>Professional Experience</h2>
      <div className="timeline">{experience.map((job) => (
        <article className="timeline-item" key={job.title}>
          <p className="date-range"><span>{job.dates[0]}</span><span>{job.dates[1]}</span></p>
          <div className="timeline-content">
            <div className="experience-heading"><h5>{job.title}</h5><div className="company-brand-stack" aria-label={job.brandLabel}>
              {job.brands.map((brand) => <img className={`company-brand ${brand.className}`} src={brand.src} alt={brand.alt} key={brand.alt} />)}
            </div></div>
            <p className="client-info">{job.details}</p>
            <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {job.project && <p className="tech-stack-item"><strong>Project:</strong> {job.project}</p>}
            <p className="tech-stack-item"><strong>Tech Stack:</strong> {job.stack}</p>
          </div>
        </article>
      ))}</div>
    </section>
  );
}

function Projects() {
  return (
    <section className="key-projects" id="projects" aria-labelledby="key-projects-title">
      <h2 id="key-projects-title">Key Projects</h2>
      <div className="project-grid">{projects.map((project) => (
        <article className="project-card" key={project.title}>
          <h3><i className={`fa-solid ${project.icon}`} aria-hidden="true" /> {project.title}</h3>
          <p className="project-meta">{project.meta}</p><p>{project.summary}</p>
          <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}</div>
    </section>
  );
}

function Skills() {
  return (
    <div className="col-lg-2" id="skills">
      <InfoCard title="Technical Skills"><div className="skills-grid">
        {skillGroups.map((group) => <section className="skill-group" key={group.title}><h6>{group.title}</h6><ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>)}
      </div></InfoCard>
    </div>
  );
}

function Resume() {
  return (
    <main className="main-content-section">
      <div className="container-fluid resume-container"><div className="row">
        <SummaryColumn />
        <div className="col-lg-7"><ExperienceTimeline /><Projects /></div>
        <Skills />
      </div></div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container"><div className="row"><div className="col-md-12 text-center">Proven Experience | Strong Leadership | Innovative Solutions | Continuous Growth</div></div></div>
      <div className="closing-note"><span>“Let’s build a smarter, more connected future together.”</span></div>
    </footer>
  );
}

export default function App() {
  return <><div className="menu-shell"><Navigation /></div><Hero /><Introduction /><Highlights /><Resume /><Footer /></>;
}
