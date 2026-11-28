import React from 'react'
import CloudScene from './CloudScene'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Cloud, Code2, Github,
  Linkedin, Mail, Menu, Server, ShieldCheck, Workflow, X, ExternalLink,
  BriefcaseBusiness, Terminal, Boxes, Database, ChartNoAxesCombined
} from 'lucide-react'

const profile = {
  name: 'Lakshmi Narayana Uda',
  role: 'Azure Cloud & DevOps Engineer',
  email: 'luckysiddi3255@gmail.com',
  github: 'https://github.com/luckysuie',
  linkedin: 'https://www.linkedin.com/in/uda-lakshmi-narayana/',
  resume: import.meta.env.BASE_URL + 'Lakshmi-Narayana-Resume.pdf',
}

const skills = [
  { title: 'Azure infrastructure', icon: Cloud, items: ['Azure VMs', 'VM Scale Sets', 'App Service', 'Azure SQL', 'Blob Storage', 'Azure Backup'] },
  { title: 'Build & release', icon: Workflow, items: ['Azure DevOps', 'Jenkins', 'YAML pipelines', 'Maven', 'SonarCloud / SonarQube', 'Trivy'] },
  { title: 'Containers & provisioning', icon: Boxes, items: ['Docker', 'Azure Container Registry', 'Kubernetes / AKS', 'Terraform', 'ARM templates', 'Azure CLI'] },
  { title: 'Networking & identity', icon: ShieldCheck, items: ['VNets', 'NSGs', 'Private Endpoints', 'Microsoft Entra ID', 'RBAC', 'Key Vault'] },
  { title: 'Monitoring & diagnostics', icon: ChartNoAxesCombined, items: ['Azure Monitor', 'Log Analytics', 'Application Insights', 'Alerts', 'Web App Log Stream'] },
  { title: 'Application environments', icon: Server, items: ['Java / Spring Boot', '.NET', 'Linux', 'Windows Server', 'Git', 'GitHub'] },
]

const projects = [
  {
    number: '01',
    title: 'Jenkins CI/CD for Java Spring Boot',
    description: 'Built a Jenkins pipeline to build a Spring Boot application with Maven, run code analysis, scan the container image and publish a Docker image.',
    tags: ['Jenkins', 'Maven', 'SonarQube', 'Docker', 'Trivy'],
    outcome: 'The pipeline makes code-quality findings and image vulnerabilities visible before a release reaches deployment.',
    link: 'https://github.com/luckysuie/Pipelines',
  },
  {
    number: '02',
    title: 'GitOps deployment with Argo CD and AKS',
    description: 'Explored a GitOps delivery workflow using Jenkins, Argo CD and Azure Kubernetes Service, with supporting Azure services and monitoring.',
    tags: ['Azure AKS', 'Argo CD', 'Jenkins', 'Key Vault', 'Azure SQL'],
    outcome: 'Used Prometheus and Grafana to explore workload observability alongside Git-driven delivery.',
    link: 'https://github.com/luckysuie/azurecloud-devops-projects',
  },
  {
    number: '03',
    title: 'Azure DevOps container pipeline',
    description: 'Packaged a .NET application as a Docker image and used Azure DevOps to publish it to ACR for deployment on AKS.',
    tags: ['Azure DevOps', 'ACR', 'Docker', 'AKS', 'Trivy'],
    outcome: 'Trivy adds an image inspection step before the workload reaches the cluster.',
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
    outcome: 'Investigated managed identity and application settings when the hosted application needed access to secrets.',
    link: 'https://github.com/luckysuie/Java-springboot',
  },
  {
    number: '06',
    title: 'Terraform reusable infrastructure',
    description: 'Separated Azure resource definitions into reusable Terraform modules and a root configuration.',
    tags: ['Terraform', 'Azure', 'Modules', 'Infrastructure as Code'],
    outcome: 'Variables supply environment-specific values while outputs expose the resources a dependent module needs.',
    link: 'https://github.com/luckysuie/azurecloud-devops-projects',
  },
]

const experience = [{
  period: 'January 2023 — Present',
  title: 'Azure Cloud & DevOps Engineer',
  company: 'NCPL Consulting · India',
  details: 'I manage Azure infrastructure across development, test, and production. I provision infrastructure with Terraform, maintain its remote state in Azure Blob Storage, and automate releases through Azure DevOps and Jenkins. When connectivity, permissions, or pod failures interrupt a release, I trace the failure across the pipeline and the platform, implement the correction, and document the cause.',
}]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

const stages = [
  { name: 'Build', icon: Code2, tool: 'Azure Pipelines', detail: 'Compile the application and publish the build artifact.' },
  { name: 'Scan', icon: ShieldCheck, tool: 'Trivy', detail: 'Inspect the container image for known vulnerabilities before release.' },
  { name: 'Publish', icon: Boxes, tool: 'Azure Container Registry', detail: 'Push the tagged image to the registry for deployment.' },
  { name: 'Deploy', icon: Cloud, tool: 'Azure Kubernetes Service', detail: 'Roll out the image and inspect pod events, readiness, and logs.' },
]

function DeliveryDiagram() {
  const [selected, select] = React.useState(0)
  const stage = stages[selected]
  return <section className="delivery" aria-label="Interactive container delivery example">
    <div className="diagram-title"><Cloud size={20}/> Azure container delivery</div>
    <CloudScene stage={selected} />
    <div className="stage-row">{stages.map(({ name, icon: Icon }, index) =>
      <button key={name} type="button" aria-pressed={selected === index} onClick={() => select(index)}>
        <Icon size={24}/><span>{name}</span>
      </button>)}</div>
    <div key={stage.name} className="stage-detail" aria-live="polite"><small>{stage.name.toUpperCase()}</small><h3>{stage.tool}</h3><p>{stage.detail}</p></div>
  </section>
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const closeMenu = () => setMenuOpen(false)
  React.useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(entry => {
        entry.target.classList.add('arrived')
        observer.unobserve(entry.target)
      })
    })
    document.querySelectorAll('.project-card,.skill-card,.cert-card').forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  const navItems = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Experience', '#experience'],
  ]

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to home">
          <span className="brand-mark">LN</span><span>lakshmi<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> Open to Cloud, DevOps & SRE roles</div>
            <p className="hero-kicker">BASED IN INDIA</p>
            <h1>Lakshmi<br/><em>Narayana Uda</em><span className="accent">.</span></h1>
            <h2>Azure Cloud & DevOps Engineer</h2>
            <p className="hero-description">
              I provision Azure environments with Terraform, build delivery pipelines for Java and .NET applications, and diagnose failures on AKS.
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
          <DeliveryDiagram />

        </section>

        <section className="quick-stats">
          <div><strong>3+ yrs</strong><span>Cloud & DevOps experience</span></div>
          <div><strong>Azure</strong><span>Cloud platform focus</span></div>
          <div><strong>CI/CD</strong><span>Automated releases</span></div>
          <div><strong>AKS</strong><span>Production troubleshooting</span></div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Selected engineering projects" text="Personal projects and hands-on labs covering build automation, cloud hosting, and Kubernetes delivery." />
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><div className="project-art" aria-hidden="true">{React.createElement([Workflow, Boxes, Cloud, Code2, Server, Database][Number(project.number)-1], {size:36,strokeWidth:1.3})}</div><a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={19} /></a></div>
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

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="ENGINEERING APPROACH" title="How I troubleshoot a release" />
          <div className="about-grid"><div className="about-copy"><p>A release can pass its build and still fail when a pod pulls an image or an application reaches for a secret. I work across those boundaries, from container packaging and access controls to runtime diagnostics.</p><p>At NCPL Consulting, I use pipeline output, Kubernetes events, and Azure telemetry to narrow a failure to its source. I document the correction so the next engineer can recognize the same signal.</p></div><div className="about-note">
              <div className="note-icon"><BriefcaseBusiness size={22} /></div>
              <h3>How I work</h3>
              <ul>
                <li>Inspect pod events for image-pull failures and container restarts</li>
                <li>Trace connectivity through DNS, subnets, and NSGs</li>
                <li>Check managed identities and RBAC when access fails</li>
                <li>Record the root cause and corrective action</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="TOOLKIT" title="Technologies I work with" text="The tools I use to provision infrastructure, release applications, and investigate production incidents." />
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

        <section className="section-wrap content-section" id="experience">
          <SectionHeading eyebrow="EXPERIENCE" title="Professional experience" text="Cloud infrastructure, application delivery, and production support." />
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
          
        </section>

        <section className="section-wrap content-section" id="certifications">
          <SectionHeading eyebrow="LEARNING" title="Certifications &amp; continuous learning" text="Microsoft and GitHub credentials in cloud operations and software delivery." />
          {[
            ['Microsoft Certified: Azure Fundamentals', 'Microsoft'],
            ['GitHub Foundations', 'GitHub'],
            ['Microsoft Applied Skills', 'Deploy and configure Azure Monitor • Configure secure access to your workloads using Azure networking • Implement security through a pipeline using Azure DevOps • Secure storage for Azure Files and Azure Blob Storage'],
            ['Get Started with Google Workspace Tools', 'Google Workspace skill badge'],
          ].map(([title, description]) => (
            <article className="cert-card" key={title}>
              <div className="cert-icon"><Award size={23} /></div>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
          <h2>Education</h2>
          <article className="cert-card"><div><h3>Bachelor’s degree in Computer Science</h3><p>Acharya Nagarjuna University · June 2017 – October 2020</p></div></article>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">GET IN TOUCH</span>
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
