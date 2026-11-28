import React from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Cloud, Code2, Github,
  Linkedin, Mail, Menu, Server, ShieldCheck, Workflow, X, ExternalLink,
  BriefcaseBusiness, Terminal, Boxes, Database, ChartNoAxesCombined
} from 'lucide-react'

const profile = {
  name: 'Lakshmi Narayana Uda',
  role: 'Azure Cloud & DevOps Engineer',
  email: 'your-email@example.com', // Replace with your public contact email
  github: 'https://github.com/luckysuie',
  linkedin: 'https://www.linkedin.com/', // Replace with your LinkedIn profile URL
  resume: '/Lakshmi-Narayana-Resume.pdf',
}

const skills = [
  { title: 'Cloud platforms', icon: Cloud, items: ['Microsoft Azure', 'AWS', 'Azure App Service', 'Azure Kubernetes Service', 'Azure Storage', 'Azure Key Vault'] },
  { title: 'DevOps & CI/CD', icon: Workflow, items: ['Azure DevOps Pipelines', 'Jenkins', 'GitHub Actions', 'Argo CD', 'SonarQube', 'Trivy'] },
  { title: 'Containers & IaC', icon: Boxes, items: ['Docker', 'Kubernetes', 'Terraform', 'Helm fundamentals', 'YAML', 'Git'] },
  { title: 'Development & data', icon: Code2, items: ['Java / Spring Boot', '.NET fundamentals', 'Linux', 'SQL', 'Power BI', 'PowerShell fundamentals'] },
]

const projects = [
  {
    number: '01',
    title: 'Jenkins CI/CD for Java Spring Boot',
    description: 'Built a Jenkins pipeline to build a Spring Boot application with Maven, run code analysis, scan the container image and publish a Docker image.',
    tags: ['Jenkins', 'Maven', 'SonarQube', 'Docker', 'Trivy'],
    outcome: 'Hands-on CI pipeline practice covering build, quality and container security stages.',
    link: 'https://github.com/luckysuie/Pipelines',
  },
  {
    number: '02',
    title: 'GitOps deployment with Argo CD and AKS',
    description: 'Practised a Kubernetes delivery workflow using Jenkins, Argo CD and Azure Kubernetes Service, with supporting Azure services and monitoring.',
    tags: ['Azure AKS', 'Argo CD', 'Jenkins', 'Key Vault', 'Azure SQL'],
    outcome: 'Explored GitOps deployment patterns and application observability with Grafana and Prometheus.',
    link: 'https://github.com/luckysuie/azurecloud-devops-projects',
  },
  {
    number: '03',
    title: 'Azure DevOps container pipeline',
    description: 'Worked through a CI/CD workflow for a .NET application using Docker, Azure Container Registry and AKS, including vulnerability scanning.',
    tags: ['Azure DevOps', 'ACR', 'Docker', 'AKS', 'Trivy'],
    outcome: 'Practised container build, registry publishing, security scanning and Kubernetes deployment.',
    link: 'https://github.com/luckysuie/azurecloud-devops-projects',
  },
  {
    number: '04',
    title: 'GitHub Actions deployment workflow',
    description: 'Designed a multi-stage workflow concept for application build, code analysis, container publishing and controlled promotion between environments.',
    tags: ['GitHub Actions', 'ACR', 'CI/CD', 'Approvals', 'Azure'],
    outcome: 'Focused on repeatable automation, environment separation and safer release practices.',
    link: 'https://github.com/luckysuie/Pipelines',
  },
  {
    number: '05',
    title: 'Java application on Azure App Service',
    description: 'Deployed and troubleshot a Java Spring Boot application on Azure App Service, with configuration and Key Vault integration practice.',
    tags: ['Azure App Service', 'Java 21', 'Spring Boot', 'Key Vault'],
    outcome: 'Gained practical experience with application hosting, configuration and managed identity troubleshooting.',
    link: 'https://github.com/luckysuie/Java-springboot',
  },
  {
    number: '06',
    title: 'Terraform reusable infrastructure',
    description: 'Practised organizing Terraform code into root configuration files and reusable modules for Azure resource provisioning.',
    tags: ['Terraform', 'Azure', 'Modules', 'Infrastructure as Code'],
    outcome: 'Built familiarity with variables, outputs, providers and modular infrastructure structure.',
    link: 'https://github.com/luckysuie/azurecloud-devops-projects',
  },
]

const experience = [
  {
    period: 'Jan 2023 — Present',
    title: 'Team Lead & Training / Operations Coordinator',
    company: 'NCPL',
    details: 'Coordinate technical training operations, communicate with trainers and learners, track progress, support issue resolution and maintain operational reporting. Work with cloud and DevOps learning programmes and project follow-ups.',
  },
  {
    period: 'Sep 2024 — Present',
    title: 'HR Manager',
    company: 'Void Solutions',
    details: 'HR-focused experience included in a separate role context. Update this entry if your current resume uses different dates or title before publishing.',
  },
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const closeMenu = () => setMenuOpen(false)

  const navItems = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Experience', '#experience'], ['Contact', '#contact'],
  ]

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to home">
          <span className="brand-mark">LN</span><span>lakshmi<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> Open to relevant opportunities</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>{profile.name}<span className="accent">.</span></h1>
            <h2>Building reliable cloud infrastructure &amp; delivery workflows.</h2>
            <p className="hero-description">
              {profile.role} with hands-on project experience across Azure, AWS, CI/CD,
              containers and infrastructure automation — backed by 3+ years of
              technical coordination and operations experience.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17} /></a>
              <a className="button button-secondary" href={profile.resume}>View resume <ArrowUpRight size={17} /></a>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Cloud and DevOps illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-glow" />
            <div className="terminal-card">
              <div className="terminal-top"><span /><span /><span /><small>cloud-workflow.sh</small></div>
              <div className="terminal-body">
                <p><i>$</i> git push origin main</p>
                <p className="muted-line">→ Triggering CI pipeline...</p>
                <p><i>✓</i> Build completed</p>
                <p><i>✓</i> Image scanned</p>
                <p><i>✓</i> Deploying to Kubernetes</p>
                <p className="terminal-ready">READY <span>●</span></p>
              </div>
            </div>
            <div className="floating-icon cloud-icon"><Cloud size={27} /></div>
            <div className="floating-icon code-icon"><Code2 size={25} /></div>
            <div className="visual-caption"><span className="caption-line" /> CLOUD • AUTOMATION • DELIVERY</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
        </section>

        <section className="quick-stats">
          <div><strong>3+ yrs</strong><span>Operations experience</span></div>
          <div><strong>Azure</strong><span>Cloud platform focus</span></div>
          <div><strong>CI/CD</strong><span>Build &amp; deployment practice</span></div>
          <div><strong>GitOps</strong><span>Kubernetes delivery practice</span></div>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="Cloud-minded. Process-driven." text="A practical mix of coordination experience, cloud learning and hands-on DevOps project work." />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I enjoy understanding how applications move from code to a reliable running environment.</p>
              <p>My professional background includes more than three years in technical coordination and operations. Alongside that work, I have been building practical skills through Azure and DevOps projects — working with CI/CD pipelines, Docker, Kubernetes, Terraform and cloud services.</p>
              <p>I value clear communication, structured troubleshooting, documentation and continuous learning. I am interested in opportunities where I can keep growing in cloud engineering, DevOps and site reliability practices.</p>
            </div>
            <div className="about-note">
              <div className="note-icon"><BriefcaseBusiness size={22} /></div>
              <h3>How I work</h3>
              <ul>
                <li>Break problems into practical steps</li>
                <li>Document and communicate clearly</li>
                <li>Automate repeatable delivery tasks</li>
                <li>Keep learning through real projects</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with" text="A snapshot of the platforms and tools used in my learning and project work. Skill depth varies by technology." />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card" key={title}>
                <div className="skill-icon"><Icon size={21} /></div>
                <h3>{title}</h3>
                <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects &amp; hands-on practice" text="Practical cloud and DevOps projects. Open the linked repositories to review available code and documentation." />
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span className="project-number">{project.number}</span><a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={19} /></a></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-outcome"><ShieldCheck size={16} /><span>{project.outcome}</span></div>
                <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View repository <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
          <div className="repo-banner">
            <div><Github size={23} /><div><strong>More code on GitHub</strong><span>Explore repositories, pipeline examples and project notes.</span></div></div>
            <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <SectionHeading eyebrow="04 / EXPERIENCE" title="Professional experience" text="My career combines people coordination, operational ownership and technical learning." />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">{index + 1}</div>
                <div className="timeline-content">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.details}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="small-disclaimer">Please review the role titles and dates above against your latest resume before publishing. Remove any entry that does not belong on the version you share publicly.</p>
        </section>

        <section className="section-wrap content-section" id="certifications">
          <SectionHeading eyebrow="05 / LEARNING" title="Certifications &amp; continuous learning" text="Keep this section aligned with credentials you have actually earned." />
          <div className="cert-card">
            <div className="cert-icon"><Award size={23} /></div>
            <div><h3>Microsoft Certified: Azure Fundamentals (AZ-900)</h3><p>Completed • Microsoft</p></div>
            <span className="cert-status">Completed</span>
          </div>
          <div className="cert-card cert-muted">
            <div className="cert-icon"><ChartNoAxesCombined size={23} /></div>
            <div><h3>Further cloud &amp; DevOps learning</h3><p>Add verified certifications, badges and credential links here as you earn them.</p></div>
            <span className="cert-status in-progress">Ongoing</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">06 / GET IN TOUCH</span>
            <h2>Let's build something<br /><span className="accent">reliable.</span></h2>
            <p>Interested in cloud, DevOps or SRE opportunities? I'd be happy to connect and discuss how my experience and project work could contribute.</p>
            <a className="button button-primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Lakshmi%20Narayana`}>Send me an email <Mail size={17} /></a>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">LN</span><span>lakshmi<span className="brand-dot">.</span></span></a>
        <span>© {new Date().getFullYear()} Lakshmi Narayana Uda. Built with React.</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
