import { useState, useEffect, useRef } from 'react'
import {
  Mail,
  Terminal as TerminalIcon,
  ExternalLink,
  Briefcase,
  Award,
  BookOpen,
  ChevronRight,
  Check,
  Code,
  Brain,
  Database,
  Cpu,
  Download,
  User,
  CheckCircle2,
  AlertCircle,
  GitFork,
  Star,
  Send,
  Zap,
  Layers,
  BarChart3,
  Users,
  Cloud
} from 'lucide-react'
import { portfolioConfig } from './portfolioConfig'
import './App.css'

// Custom Brand Icons since Lucide removed them in newer releases
const GithubIcon = ({ size = 20, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const TwitterIcon = ({ size = 20, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

// Helper to convert hex color to RGB string for css variables
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '139, 92, 246';
}

function App() {
  // Config state (starts with loaded config, can be edited live)
  const [config] = useState(portfolioConfig);
  const [activeTheme] = useState(portfolioConfig.themes[0]);
  const [activeSkillCategory, setActiveSkillCategory] = useState(portfolioConfig.skills[0].category);

  // GitHub state
  const [repos, setRepos] = useState([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [reposError, setReposError] = useState(null);
  const [showForks, setShowForks] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Terminal State
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'output', text: 'Welcome to Lavanya\'s Interactive Terminal! 🚀' },
    { type: 'output', text: 'Type "help" for a list of available commands, or click the quick commands below.' }
  ]);
  const terminalBottomRef = useRef(null);

  // Fallback Mock Projects (if github api is rate-limited or offline)
  const fallbackProjects = [
    {
      name: "lavanya-portfolio",
      description: "A premium, unique interactive portfolio template featuring a live customization panel, mock command-line terminal, and dynamic github integrations.",
      html_url: "https://github.com/Lavanya-FM/lavanya-portfolio",
      stargazers_count: 5,
      forks_count: 1,
      language: "React/CSS"
    },
    {
      name: "task-flow-dashboard",
      description: "A glassmorphic task management dashboard featuring responsive columns, drag-and-drop mechanics, and custom charts.",
      html_url: "https://github.com/Lavanya-FM/task-flow-dashboard",
      stargazers_count: 8,
      forks_count: 2,
      language: "TypeScript"
    },
    {
      name: "weather-radar-io",
      description: "Real-time weather query application with interactive radar maps, weather warnings, and local forecast graphs.",
      html_url: "https://github.com/Lavanya-FM/weather-radar-io",
      stargazers_count: 3,
      forks_count: 0,
      language: "JavaScript"
    },
    {
      name: "api-hub-gateway",
      description: "A middleware API gateway interface with token rate-limiting, custom logs, and route forwarding specifications.",
      html_url: "https://github.com/Lavanya-FM/api-hub-gateway",
      stargazers_count: 12,
      forks_count: 4,
      language: "NodeJS"
    },
    {
      name: "retro-code-editor",
      description: "In-browser code environment featuring syntax highlighting, customizable theme bindings, and a terminal runner output.",
      html_url: "https://github.com/Lavanya-FM/retro-code-editor",
      stargazers_count: 15,
      forks_count: 3,
      language: "HTML5/JS"
    },
    {
      name: "smart-health-app",
      description: "A conceptual tracking application displaying calories, exercise routes, sleep analysis, and dynamic daily challenges.",
      html_url: "https://github.com/Lavanya-FM/smart-health-app",
      stargazers_count: 6,
      forks_count: 1,
      language: "React"
    }
  ];

  // Fetch GitHub repos
  useEffect(() => {
    const fetchRepos = async () => {
      setReposLoading(true);
      setReposError(null);

      // Extract username from github link
      let username = "Lavanya-FM";
      try {
        const urlObj = new URL(config.personal.github);
        username = urlObj.pathname.replace(/^\//, '');
      } catch (e) {
        console.warn("Invalid github url, using fallback username");
      }

      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`);
        if (!response.ok) {
          throw new Error(`Failed to fetch: status ${response.status}`);
        }
        const data = await response.json();

        // Sort by stars desc, then update desc
        const sorted = data.sort((a, b) => {
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.updated_at) - new Date(a.updated_at);
        });

        setRepos(sorted);
      } catch (err) {
        console.error("Error fetching github repos:", err);
        setReposError(err.message);
        // Fall back to template projects
        setRepos(fallbackProjects);
      } finally {
        setReposLoading(false);
      }
    };

    fetchRepos();
  }, [config.personal.github]);

  // Scroll to bottom of terminal when history changes
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // CSS theme style object mapped based on selected theme
  const themeStyle = {
    '--primary': activeTheme.primary,
    '--primary-glow': activeTheme.glow,
    '--secondary': activeTheme.secondary,
    '--bg-gradient': activeTheme.gradient,
    '--primary-rgb': hexToRgb(activeTheme.primary)
  };

  // Run terminal commands
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const input = terminalInput.trim().toLowerCase();
    const newHistory = [...terminalHistory, { type: 'input', text: terminalInput }];

    switch (input) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: 'Available Commands:\n' +
            '  about     - Display personal details\n' +
            '  skills    - View interactive tech stack assessment\n' +
            '  repos     - List latest GitHub projects\n' +
            '  edu       - View educational qualifications\n' +
            '  certs     - List professional certifications\n' +
            '  theme     - Cycle through color theme designs\n' +
            '  contact   - Print quick email and social paths\n' +
            '  clear     - Wipe clean the terminal screen\n' +
            '  secret    - Run system diagnostics easter egg'
        });
        break;
      case 'about':
        newHistory.push({
          type: 'output',
          text: `Name: ${config.personal.name}\n` +
            `Role: ${config.personal.title}\n` +
            `Tagline: ${config.personal.subtitle}\n` +
            `Bio: ${config.personal.bio}`
        });
        break;
      case 'skills':
        const skillsText = config.skills.map(cat => {
          const bars = cat.items.map(skill => {
            const barLength = Math.round(skill.level / 10);
            const filled = '█'.repeat(barLength);
            const empty = '░'.repeat(10 - barLength);
            return `  ${skill.name.padEnd(30)} [${filled}${empty}] ${skill.level}%`;
          }).join('\n');
          return `[${cat.category}]\n${bars}`;
        }).join('\n\n');
        newHistory.push({ type: 'output', text: skillsText });
        break;
      case 'repos':
        const repoList = repos.slice(0, 5).map(r =>
          `• ${r.name.padEnd(25)} ★ ${r.stargazers_count.toString().padEnd(4)} ⚡ ${r.language || 'Code'} \n  Link: ${r.html_url}`
        ).join('\n');
        newHistory.push({
          type: 'output',
          text: `Top Active Repositories from ${config.personal.github}:\n\n${repoList || 'No repos found.'}`
        });
        break;
      case 'edu':
        const eduText = config.education.map(e =>
          `• ${e.degree}\n  Institution: ${e.institution} (${e.year})`
        ).join('\n\n');
        newHistory.push({ type: 'output', text: `Educational Background:\n\n${eduText}` });
        break;
      case 'certs':
        const certsText = config.certifications.map(c =>
          `• ${c.name} - Issued by ${c.issuer}`
        ).join('\n');
        newHistory.push({ type: 'output', text: `Professional Certifications:\n\n${certsText}` });
        break;
      case 'theme':
        newHistory.push({ type: 'output', text: 'Theme is locked to Cyber Pulse ❄️' });
        break;
      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Feel free to reach out:\n` +
            `  Email:    ${config.personal.email}\n` +
            `  GitHub:   ${config.personal.github}\n` +
            `  LinkedIn: ${config.personal.linkedin}`
        });
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      case 'secret':
        newHistory.push({
          type: 'output',
          text: '🛸 ANTIGRAVITY ENGINE INITIATED...\n' +
            'Telecom Churn Predictive Model Accuracy: 92% (Random Forest/Logistic Regression)\n' +
            'Cognifyz Data analysis: Operational Efficiency Optimized by 25%\n' +
            'Lavanya Raj Ganeshan is ready to compile amazing things! 💻📊'
        });
        break;
      default:
        newHistory.push({
          type: 'output',
          text: `Command not found: "${terminalInput}". Type "help" for valid command definitions.`
        });
    }

    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  const runQuickCommand = (cmd) => {
    setTerminalInput(cmd);
    setTimeout(() => {
      // Simulate standard submission
      const input = cmd.toLowerCase();
      const newHistory = [...terminalHistory, { type: 'input', text: cmd }];

      if (input === 'clear') {
        setTerminalHistory([]);
        return;
      }

      if (input === 'help') {
        newHistory.push({
          type: 'output',
          text: 'Available Commands:\n' +
            '  about     - Display personal details\n' +
            '  skills    - View tech stack assessment\n' +
            '  repos     - List latest GitHub projects\n' +
            '  edu       - View educational qualifications\n' +
            '  certs     - List professional certifications\n' +
            '  theme     - Cycle through color theme designs\n' +
            '  contact   - Print quick email and social paths\n' +
            '  clear     - Wipe clean the terminal screen\n' +
            '  secret    - Run system diagnostics easter egg'
        });
      } else if (input === 'about') {
        newHistory.push({
          type: 'output',
          text: `Name: ${config.personal.name}\n` +
            `Role: ${config.personal.title}\n` +
            `Tagline: ${config.personal.subtitle}\n` +
            `Bio: ${config.personal.bio}`
        });
      } else if (input === 'skills') {
        const skillsText = config.skills.map(cat => {
          const bars = cat.items.map(skill => {
            const barLength = Math.round(skill.level / 10);
            const filled = '█'.repeat(barLength);
            const empty = '░'.repeat(10 - barLength);
            return `  ${skill.name.padEnd(30)} [${filled}${empty}] ${skill.level}%`;
          }).join('\n');
          return `[${cat.category}]\n${bars}`;
        }).join('\n\n');
        newHistory.push({ type: 'output', text: skillsText });
      } else if (input === 'repos') {
        const repoList = repos.slice(0, 5).map(r =>
          `• ${r.name.padEnd(25)} ★ ${r.stargazers_count.toString().padEnd(4)} ⚡ ${r.language || 'Code'} \n  Link: ${r.html_url}`
        ).join('\n');
        newHistory.push({
          type: 'output',
          text: `Top Active Repositories from ${config.personal.github}:\n\n${repoList || 'No repos found.'}`
        });
      } else if (input === 'edu') {
        const eduText = config.education.map(e =>
          `• ${e.degree}\n  Institution: ${e.institution} (${e.year})`
        ).join('\n\n');
        newHistory.push({ type: 'output', text: `Educational Background:\n\n${eduText}` });
      } else if (input === 'certs') {
        const certsText = config.certifications.map(c =>
          `• ${c.name} - Issued by ${c.issuer}`
        ).join('\n');
        newHistory.push({ type: 'output', text: `Professional Certifications:\n\n${certsText}` });
      } else if (input === 'theme') {
        newHistory.push({ type: 'output', text: 'Theme is locked to Cyber Pulse ❄️' });
      } else if (input === 'contact') {
        newHistory.push({
          type: 'output',
          text: `Feel free to reach out:\n` +
            `  Email:    ${config.personal.email}\n` +
            `  GitHub:   ${config.personal.github}\n` +
            `  LinkedIn: ${config.personal.linkedin}`
        });
      } else if (input === 'secret') {
        newHistory.push({
          type: 'output',
          text: '🛸 ANTIGRAVITY ENGINE INITIATED...\n' +
            'Telecom Churn Predictive Model Accuracy: 92% (Random Forest/Logistic Regression)\n' +
            'Cognifyz Data analysis: Operational Efficiency Optimized by 25%\n' +
            'Lavanya Raj Ganeshan is ready to drive data insights! 📊💻✨'
        });
      }

      setTerminalHistory(newHistory);
      setTerminalInput('');
    }, 100);
  };

  // Form Submission Mock Handler
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ type: 'error', message: 'Please fill in all input fields.' });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: null, message: '' });

    setTimeout(() => {
      setIsSubmitting(false);
      setFormStatus({
        type: 'success',
        message: `Thank you, ${formData.name}! Your mock message was processed. Since this is a portfolio template, she will receive direct emails when this is linked to a form submission service.`
      });
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  // Theme and config options are locked to Cyber Pulse theme settings.

  // Filter repos based on fork checkbox
  const filteredRepos = repos.filter(repo => showForks || !repo.fork).slice(0, 6);

  return (
    <div
      className="dark-mode"
      style={themeStyle}
    >
      {/* Background Animated Blurs */}
      <div className="orb orb-primary"></div>
      <div className="orb orb-secondary"></div>

      {/* Sleek Header / Navbar */}
      <header className="navbar">
        <div className="container nav-container">
          <a href="#hero" className="nav-logo">
            <Code size={20} />
            <span>{config.personal.name}</span>
          </a>

          <nav className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#achievements" className="nav-link">Milestones</a>
            <a href="#terminal" className="nav-link">Terminal</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn nav-btn-primary">
              Hire Me
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="section container">
        <div className="hero-wrapper">
          <div className="hero-content">
            <div className="hero-welcome">
              <Cpu size={14} />
              <span>Available for Freelance & Full-time</span>
            </div>
            <h1 className="hero-name">
              Hi, I'm <span>{config.personal.name}</span>
            </h1>
            <h2 className="hero-subtitle">{config.personal.title}</h2>
            <p className="hero-bio">{config.personal.bio}</p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <ChevronRight size={16} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get in Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href={config.personal.github} target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href={config.personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href={config.personal.twitter} target="_blank" rel="noopener noreferrer" className="social-link" title="Twitter">
                <TwitterIcon size={20} />
              </a>
              <a href={`mailto:${config.personal.email}`} className="social-link" title="Email Direct">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-container glass-panel animate-float">
              <img
                src={config.personal.avatar}
                alt={config.personal.name}
                className="avatar-image"
              />
              <div className="floating-badge badge-top">
                <Code size={14} className="badge-icon" style={{ color: 'var(--primary)' }} />
                <span className="badge-text">AI/ML Engineer</span>
              </div>
              <div className="floating-badge badge-bottom">
                <Database size={14} className="badge-icon" style={{ color: 'var(--secondary)' }} />
                <span className="badge-text">Data Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Skills Section */}
      <section id="about" className="section container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">My <span>Technical DNA</span></h2>
        </div>

        <div className="about-grid">
          {/* Left Details */}
          <div className="about-details">
            <p className="about-text">
              I specialize in leveraging machine learning and data analytics to extract meaningful patterns from raw data, building end-to-end pipelines that fuel intelligent decision-making. Here are some of my operational metrics:
            </p>
            <div className="stats-grid">
              {config.stats.map((stat, i) => (
                <div className="stat-card glass-panel" key={i}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Skills Panel */}
          <div className="skills-container glass-panel" style={{ padding: '32px' }}>
            <div className="skills-tabs">
              {config.skills.map((categoryObj, idx) => (
                <button
                  key={idx}
                  className={`skills-tab ${activeSkillCategory === categoryObj.category ? 'active' : ''}`}
                  onClick={() => setActiveSkillCategory(categoryObj.category)}
                >
                  {categoryObj.category}
                </button>
              ))}
            </div>

            <div className="skills-list">
              {config.skills
                .find(cat => cat.category === activeSkillCategory)
                ?.items.map((skill, idx) => (
                  <div className="skill-item" key={idx}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="section container">
        <div className="section-header">
          <span className="section-tag">Career Trail</span>
          <h2 className="section-title">Experience & <span>Education</span></h2>
        </div>

        <div className="career-grid">
          {/* Left Column: Experience */}
          <div className="experience-column">
            <h3 className="career-column-title">
              <Briefcase size={20} />
              Professional Experience
            </h3>
            {config.experience.map((item, i) => (
              <div className="career-card glass-panel" key={i}>
                <div className="career-card-header">
                  <div>
                    <h4 className="career-card-title">{item.role}</h4>
                    <span className="career-card-sub">{item.company}</span>
                  </div>
                  <span className="career-card-duration">{item.duration}</span>
                </div>
                <p className="career-card-desc">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Right Column: Education */}
          <div className="education-column">
            <h3 className="career-column-title">
              <BookOpen size={20} />
              Education History
            </h3>
            {config.education.map((item, i) => (
              <div className="career-card glass-panel" key={i}>
                <div className="career-card-header">
                  <div>
                    <h4 className="career-card-title">{item.degree}</h4>
                    <span className="career-card-sub">{item.institution}</span>
                  </div>
                  <span className="career-card-duration">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section container">
        <div className="section-header">
          <span className="section-tag">Portfolio Showcase</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
        </div>

        {/* Featured Projects from Resume */}
        <div className="highlight-projects-grid">
          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Full-Stack Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Brain size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">AI Chatbot / LLM System</h3>
            <p className="highlight-project-desc">
              Built an intelligent conversational AI system powered by large language models, enabling context-aware responses and seamless natural language interactions for enterprise use cases.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">Python</span>
              <span className="highlight-project-tech-tag">LLM</span>
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">React</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Full-Stack Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Database size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">FinSight — Bank Statement Analysis</h3>
            <p className="highlight-project-desc">
              Developed a financial intelligence platform that parses and analyzes bank statements, providing actionable insights, categorization, and spending trends for individuals and businesses.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">Python</span>
              <span className="highlight-project-tech-tag">AI/ML</span>
              <span className="highlight-project-tech-tag">React</span>
              <span className="highlight-project-tech-tag">PostgreSQL</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Backend Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Code size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">JeeMail — Email POC</h3>
            <p className="highlight-project-desc">
              Proof-of-concept email platform designed for secure and efficient communication workflows, integrating custom routing, templating, and delivery tracking capabilities.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">SMTP</span>
              <span className="highlight-project-tech-tag">React</span>
              <span className="highlight-project-tech-tag">REST API</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Full-Stack Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Zap size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">JeeDrive & JeeMeet</h3>
            <p className="highlight-project-desc">
              Built a cloud-based file storage solution (JeeDrive) and a real-time video conferencing platform (JeeMeet), delivering a unified productivity suite for remote collaboration.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">WebRTC</span>
              <span className="highlight-project-tech-tag">AWS S3</span>
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">React</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Frontend Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Layers size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">Fit&Flare Studio</h3>
            <p className="highlight-project-desc">
              Designed and developed a premium fashion studio web platform enabling clients to browse collections, book styling consultations, and manage wardrobe preferences online.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">React</span>
              <span className="highlight-project-tech-tag">CSS</span>
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">PostgreSQL</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: AI Engineer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Brain size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">AI Bot Project</h3>
            <p className="highlight-project-desc">
              Developed an intelligent automation bot capable of handling complex workflows, integrating NLP for contextual understanding and performing multi-step task execution autonomously.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">Python</span>
              <span className="highlight-project-tech-tag">NLP</span>
              <span className="highlight-project-tech-tag">LLM</span>
              <span className="highlight-project-tech-tag">API</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Full-Stack Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <BarChart3 size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">BuildEstimator</h3>
            <p className="highlight-project-desc">
              A comprehensive construction cost estimation platform with AI-driven quote generation, material tracking, vendor management, and project budget forecasting for contractors.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">React</span>
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">AI/ML</span>
              <span className="highlight-project-tech-tag">AWS</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel">
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Full-Stack Developer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Users size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">CRM Platform</h3>
            <p className="highlight-project-desc">
              Built a feature-rich Customer Relationship Management system with lead tracking, pipeline management, analytics dashboards, and automated follow-up workflows for sales teams.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">React</span>
              <span className="highlight-project-tech-tag">Node.js</span>
              <span className="highlight-project-tech-tag">MySQL</span>
              <span className="highlight-project-tech-tag">REST API</span>
            </div>
          </article>

          <article className="highlight-project-card glass-panel" style={{ gridColumn: 'span 2' }}>
            <div className="highlight-project-header">
              <span className="highlight-project-role">Role: Cloud Engineer</span>
              <div className="project-icon-wrapper" style={{ background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary)', padding: '8px', borderRadius: '4px' }}>
                <Cloud size={18} />
              </div>
            </div>
            <h3 className="highlight-project-title">AWS Backend Cloud Setup</h3>
            <p className="highlight-project-desc">
              Architected and deployed a scalable production cloud infrastructure on AWS, configuring EC2 instances, RDS databases, API Gateway, Amplify for frontend hosting, and ECR for containerized deployments — enabling secure, highly available backend services.
            </p>
            <div className="highlight-project-tech">
              <span className="highlight-project-tech-tag">AWS EC2</span>
              <span className="highlight-project-tech-tag">AWS RDS</span>
              <span className="highlight-project-tech-tag">API Gateway</span>
              <span className="highlight-project-tech-tag">Amplify</span>
              <span className="highlight-project-tech-tag">ECR</span>
              <span className="highlight-project-tech-tag">Docker</span>
            </div>
          </article>
        </div>

        <div className="section-header" style={{ marginTop: '60px', marginBottom: '30px' }}>
          <span className="section-tag">Open Source</span>
          <h2 className="section-title">Active <span>GitHub Repositories</span></h2>
        </div>

        <div className="projects-header-actions">
          <div className="projects-intro">
            <p>
              Repositories pulled dynamically from her GitHub profile. She can modify her Github username inside the template setting to see her active projects instantly!
            </p>
          </div>
          <button
            className="projects-filter-btn"
            onClick={() => setShowForks(!showForks)}
          >
            <GitFork size={14} />
            {showForks ? "Hide Forked Repos" : "Show Forked Repos"}
          </button>
        </div>

        {reposLoading ? (
          <div style={{ textAlign: 'center', padding: '60px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '3px solid var(--card-border)',
              borderTopColor: 'var(--primary)',
              borderRadius: '50%',
              margin: '0 auto 20px',
              animation: 'float 2s infinite'
            }}></div>
            <p>Loading projects from GitHub API...</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredRepos.map((repo, i) => (
              <article className="project-card glass-panel" key={i}>
                <div className="project-card-header">
                  <div className="project-icon-wrapper">
                    <Code size={18} />
                  </div>
                  <div className="project-links">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-icon"
                      title="Source Code"
                    >
                      <GithubIcon size={18} />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-icon"
                        title="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-card-title">{repo.name}</h3>
                <p className="project-card-desc">
                  {repo.description || "No description provided. Click the GitHub link to inspect files and configurations."}
                </p>

                <div className="project-card-footer">
                  <div className="project-tags">
                    <span className="project-tag">{repo.language || 'Web'}</span>
                  </div>
                  <div className="project-stats">
                    <span className="project-stat" title="Stars">
                      <Star size={12} fill="var(--text-muted)" style={{ stroke: 'none' }} />
                      {repo.stargazers_count}
                    </span>
                    <span className="project-stat" title="Forks">
                      <GitFork size={12} />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Achievements & Certifications Section */}
      <section id="achievements" className="section container">
        <div className="section-header">
          <span className="section-tag">Milestones</span>
          <h2 className="section-title">Achievements & <span>Certifications</span></h2>
        </div>

        <div className="achievements-grid">
          {/* Achievements column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 className="career-column-title">
              <Award size={20} />
              Key Achievements
            </h3>
            {config.achievements.map((item, i) => (
              <div className="achievement-card glass-panel" key={i}>
                <div className="achievement-header">
                  <div className="achievement-icon-wrapper">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="achievement-title">{item.title}</h4>
                    <div className="achievement-issuer">Offered by {item.offeredBy}</div>
                  </div>
                </div>
                <p className="achievement-desc">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 className="career-column-title">
              <CheckCircle2 size={20} />
              Professional Certifications
            </h3>
            <div className="certifications-container">
              {config.certifications.map((item, i) => (
                <div className="cert-card glass-panel" key={i}>
                  <div className="cert-icon-wrapper">
                    <Award size={16} />
                  </div>
                  <div className="cert-info">
                    <span className="cert-name">{item.name}</span>
                    <span className="cert-issuer">{item.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Developer Terminal */}
      <section id="terminal" className="section container terminal-section">
        <div className="section-header">
          <span className="section-tag">Interactive Sandbox</span>
          <h2 className="section-title">Developer <span>Console Shell</span></h2>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot dot-red"></div>
              <div className="terminal-dot dot-yellow"></div>
              <div className="terminal-dot dot-green"></div>
            </div>
            <div className="terminal-title">lavanya-r@portfolio-cli: ~</div>
            <div style={{ width: '42px' }}></div>
          </div>

          <div className="terminal-body">
            <div className="terminal-welcome">
              Lavanya R Portfolio Shell v1.0.0
              <br />
              Loaded profile configuration successfully.
            </div>

            {terminalHistory.map((item, index) => (
              <div key={index} className="terminal-output-line">
                {item.type === 'input' ? (
                  <div className="terminal-command-echo">
                    <span>$</span>
                    <span>{item.text}</span>
                  </div>
                ) : (
                  <div style={{ color: item.text.includes('🛸') ? 'var(--secondary)' : '#38bdf8' }}>
                    {item.text}
                  </div>
                )}
              </div>
            ))}

            <div ref={terminalBottomRef} />

            <form onSubmit={handleTerminalSubmit} className="terminal-input-row">
              <span>$</span>
              <input
                type="text"
                className="terminal-input"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="type help..."
                aria-label="Terminal Command Input"
              />
            </form>
          </div>
        </div>

        {/* Quick Suggestion Commands Tags */}
        <div className="terminal-suggestions container" style={{ justifyContent: 'center' }}>
          <span style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TerminalIcon size={12} /> Quick Actions:
          </span>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('help')}>help</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('about')}>about</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('skills')}>skills</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('repos')}>repos</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('edu')}>edu</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('certs')}>certs</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('contact')}>contact</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('secret')}>secret</button>
          <button className="terminal-suggestion-btn" onClick={() => runQuickCommand('clear')}>clear</button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section container">
        <div className="section-header">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">Send a <span>Direct Message</span></h2>
        </div>

        <div className="contact-grid">
          {/* Info Details */}
          <div className="contact-info">
            <h3 className="contact-info-title">Let's collaborate on data solutions!</h3>
            <p className="contact-info-desc">
              Have an opening, a machine learning project, or just want to chat about data architecture? Send a message and let's coordinate.
            </p>

            <div className="contact-methods">
              <div className="contact-method-card glass-panel">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="contact-method-label">Direct Email</div>
                  <div className="contact-method-value">{config.personal.email}</div>
                </div>
              </div>

              <div className="contact-method-card glass-panel">
                <div className="contact-method-icon">
                  <GithubIcon size={20} />
                </div>
                <div>
                  <div className="contact-method-label">GitHub</div>
                  <div className="contact-method-value">{config.personal.github.replace(/^https?:\/\/(www\.)?/, '')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Input Form */}
          <div className="contact-form-panel glass-panel">
            <form onSubmit={handleContactSubmit}>
              {formStatus.message && (
                <div className={`form-status ${formStatus.type === 'success' ? 'form-status-success' : 'form-status-error'}`}>
                  {formStatus.type === 'success' ? <CheckCircle2 size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} /> : <AlertCircle size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />}
                  {formStatus.message}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Your Message</label>
                <textarea
                  id="message"
                  className="form-textarea"
                  placeholder="Describe your project details or inquiries..."
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending Transmission...' : 'Send Message'}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            <span>{config.personal.name}</span>
          </div>
          <p className="footer-text">

          </p>
          <div className="footer-socials">
            <a href={config.personal.github} target="_blank" rel="noopener noreferrer" className="footer-social"><GithubIcon size={18} /></a>
            <a href={config.personal.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social"><LinkedinIcon size={18} /></a>
            <a href={config.personal.twitter} target="_blank" rel="noopener noreferrer" className="footer-social"><TwitterIcon size={18} /></a>
          </div>
        </div>
      </footer>

      {/* Customizer drawer removed to keep layout locked to Cyber Pulse */}
    </div>
  )
}

export default App
