import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, Braces, Cloud, Code, Layers3, MapPin, Menu, Server, Workflow, X } from 'lucide-react'
import { FaAws, FaGithub } from 'react-icons/fa'
import { SiArgo, SiDocker, SiGithubactions, SiGrafana, SiJenkins, SiKubernetes, SiLinux, SiPrometheus, SiTerraform } from 'react-icons/si'
import { profile, projects, incidents } from './data'
import './style.css'

const navigation = [
  ['Home', 'home'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Troubleshooting', 'troubleshooting'],
  ['Contact', 'contact'],
]

const skills = [
  [FaAws, 'Cloud', 'AWS · Azure · EKS · EC2 · VPC · S3 · RDS · IAM · CloudFront · Route 53'],
  [SiKubernetes, 'Containers & orchestration', 'Kubernetes · Docker · Helm · CRI-O · Flannel'],
  [SiJenkins, 'CI/CD & GitOps', 'Jenkins · GitHub Actions · Git · Argo CD'],
  [SiTerraform, 'Infrastructure as code', 'Terraform · Ansible'],
  [SiPrometheus, 'Observability', 'Prometheus · Grafana · CloudWatch · Blackbox Exporter'],
  [SiLinux, 'Linux & DevSecOps', 'Bash · Ubuntu · Trivy · SonarQube · Nexus · Secrets Manager · KMS'],
]

const tools = [
  FaAws,
  SiTerraform,
  SiKubernetes,
  SiDocker,
  SiJenkins,
  SiGithubactions,
  SiArgo,
  SiPrometheus,
  SiGrafana,
]

function Avatar({ small = false }) {
  return (
    <div className={small ? 'avatar small' : 'avatar portrait'}>
      {profile.photo
        ? <img src={profile.photo} alt="Rahul Bagad" />
        : <span aria-hidden="true">RB</span>}
    </div>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="wrap nav-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Avatar small />
          <span>
            <strong>Rahul Bagad</strong>
            <small>Cloud &amp; DevOps</small>
          </span>
        </a>
        <button
          className="menu-button secondary"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'links open' : 'links'} id="navigation" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button primary header-action" href={profile.resume || profile.github}>
          {profile.resume ? 'Résumé' : 'GitHub'}
        </a>
      </div>
    </header>
  )
}

function Hero() {
  const stats = [
    ['3.2 yrs', 'Total experience'],
    ['3 yrs', 'AWS experience'],
    ['Github Actions', 'EployeeDesk CI/CD Project'],
    ['Jenkins', 'BoardGame CI/CD Project'],
  ]

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h1>
              Cloud <span className="orange">&amp; DevOps</span>
              <br />
              <span className="blue">Engineer</span>
            </h1>
            <p className="identity">
              Rahul Bagad <span aria-hidden="true">·</span> Pune, India
            </p>
            <p className="intro">
              I'm Rahul Bagad, a Cloud &amp; DevOps Engineer with 3.2 years of professional experience and hands-on expertise in AWS, Azure, Kubernetes, Docker, Terraform,jenkins and Argo CD. I focus on building secure cloud infrastructure, automating CI/CD pipelines, implementing GitOps workflows and improving application reliability through monitoring and proactive troubleshooting. My hands-on projects include <strong>AWS EKS and GitOps</strong> with Terraform and Argo CD, and <strong>Github Actions delivery pipelines</strong> with automated quality and security checks.
            </p>
            <ul className="chips" aria-label="Areas of focus">
              <li>AWS &amp; Azure</li>
              <li>Terraform &amp; Kubernetes</li>
              <li>CI/CD &amp; GitOps</li>
            </ul>
            <div className="actions">
              {profile.resume && (
                <a className="button primary" href={profile.resume} download>Download résumé (PDF)</a>
              )}
              <a className={`button ${profile.resume ? 'secondary' : 'primary'}`} href="#projects">
                View projects
              </a>
              <a className="button secondary" href="#experience">View experience</a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
          </motion.div>
          <div className="hero-portrait">
            <Avatar />
            <span className="location"><MapPin size={14} aria-hidden="true" /> Pune, India</span>
          </div>
        </div>
        <dl className="stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Section({ id, title, children }) {
  return (
    <section className="wrap section" aria-labelledby={`${id}-title`} id={id}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className="project-grid">
        {projects.map((project, index) => (
          <Project key={project.title} project={project} Icon={index ? Workflow : Cloud} />
        ))}
      </div>
    </Section>
  )
}

function Project({ project, Icon }) {
  const [selected, setSelected] = useState(0)
  const [label, steps] = project.flows[selected]
  const List = label === 'Lab topology' ? 'ul' : 'ol'

  return (
    <article className="panel project">
      <Icon size={26} className="blue" aria-hidden="true" />
      <p className="type">{project.type}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="chips">
        {project.tech.map((name) => <li key={name}>{name}</li>)}
      </ul>
      <details>
        <summary>Explore architecture and implementation</summary>
        <div className="flow-controls" aria-label="Architecture views">
          {project.flows.map(([name], index) => (
            <button key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {name}
            </button>
          ))}
        </div>
        <List className="flow" aria-label={label} key={label}>
          {steps.map((step) => <li key={step}>{step}</li>)}
        </List>
        <ul className="notes">
          {project.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </details>
      {project.links.length > 0 && (
        <div className="repo-links" aria-label="Project repositories">
          {project.links.map(([name, url]) => (
            <a key={name} href={url}>
              {name} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')
  const phone = profile.phone?.trim()
  const dialNumber = phone?.replace(/[\s()-]/g, '')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Copy the address from the email link.')
    }
  }

  return (
    <Section id="contact" title="Get in touch">
      <div className="panel contact">
        <div>
          <h3>Rahul Bagad</h3>
          <p>Cloud &amp; DevOps Engineer · Pune, Maharashtra</p>
        </div>
        <div className="actions">
          <a className="button primary" href={profile.github}>
            <FaGithub size={17} aria-hidden="true" /> GitHub profile
          </a>
          {profile.linkedin && (
            <a className="button secondary" href={profile.linkedin}>LinkedIn</a>
          )}
          {profile.resume && (
            <a className="button secondary" href={profile.resume}>Preview résumé</a>
          )}
          {profile.email && (
            <>
              <a className="button secondary" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="button secondary" onClick={copyEmail}>Copy email</button>
              <span role="status">{feedback}</span>
            </>
          )}
          {dialNumber && (
            <a className="button secondary" href={`tel:${dialNumber}`}>
              {phone}
            </a>
          )}
        </div>
      </div>
    </Section>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <Section id="experience" title="Experience">
          <div className="panel experience">
            <div>
              <Server className="blue" aria-hidden="true" />
              <h3>Cloud &amp; DevOps Engineer</h3>
              <p>3.2 years of overall experience, including 3 years with AWS.</p>
            </div>
            <div>
              <Layers3 className="blue" aria-hidden="true" />
              <h3>Hands-on platform projects</h3>
              <p>AWS infrastructure provisioning, Kubernetes delivery, CI/CD, and monitoring through the RahulInfotech and BoardGame projects.</p>
            </div>
          </div>
        </Section>
        <Section id="skills" title="Technical skills">
          <div className="tool-icons" aria-hidden="true">
            {tools.map((Icon, i) => <Icon key={i} size={27} />)}
          </div>
          <div className="skills-grid">
            {skills.map(([Icon, title, description]) => (
              <article className="panel skill" key={title}>
                <Icon className="blue" size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </Section>
        <Projects />
        <Section id="troubleshooting" title="Troubleshooting">
          <ol className="method" aria-label="Troubleshooting methodology">
            {['Impact', 'Identify', 'Investigate', 'Isolate', 'Recover', 'Verify', 'Prevent'].map(
              (step) => <li key={step}>{step}</li>
            )}
          </ol>
          <div className="incident-grid">
            {incidents.map(([title, body, command]) => (
              <details className="panel incident" key={title}>
                <summary>{title}</summary>
                <p>{body}</p>
                <pre><Code size={16} aria-hidden="true" /><code>{command}</code></pre>
              </details>
            ))}
          </div>
        </Section>
        <Contact />
      </main>
      <footer className="wrap footer">
        <span><Braces size={18} aria-hidden="true" /> Rahul Bagad · Cloud &amp; DevOps Engineer</span>
        <a href="#home">Back to top</a>
      </footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(<App />)
