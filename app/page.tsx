
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Cloud,
  Server,
  Code,
  Terminal,
  Menu,
  X,
  Container,
  GitBranch,
  Workflow,
  ShieldCheck,
  Mail,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const skills = [
  { name: "AWS", icon: Cloud },
  { name: "Linux", icon: Terminal },
  { name: "Docker", icon: Container },
  { name: "Kubernetes", icon: Server },
  { name: "Jenkins", icon: Workflow },
  { name: "Git & GitHub Actions", icon: GitBranch },
  { name: "Terraform", icon: Code },
  { name: "Nginx", icon: ShieldCheck },
];

const projects = [
  {
    title: "Cloud Infrastructure",
    description:
      "Cloud infrastructure deployment and server management using AWS services.",
    tags: ["AWS", "Linux", "Docker"],
  },
  {
    title: "CI/CD Automation",
    description:
      "Automating application build and deployment workflows using CI/CD tools.",
    tags: ["Jenkins", "GitHub Actions", "Docker"],
  },
  {
    title: "Container Deployment",
    description:
      "Containerizing applications and managing deployments using Docker and Kubernetes.",
    tags: ["Docker", "Kubernetes", "Linux"],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#" className="logo">
            POORNIMA.D
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item.name} href={item.href}>
                {item.name}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-button">
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-links">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero container">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            DEVOPS ENGINEER
          </div>

          <h1>
            Building reliable
            <br />
            <span>Cloud Infrastructure.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Poornima.D A DevOps Engineer with 1 year of hands-on
            experience in AWS, Linux, Docker, CI/CD pipelines, and cloud
            infrastructure.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/poornimadyamanna"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/poornima-d-624514259?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={21} />
            </a>

            <a href="mailto:poornimadyamanna@gmail.com" aria-label="Email">
              <Mail size={21} />
            </a>
          </div>
        </div>

        <div className="terminal-card">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>poornima@devops:~</p>
          </div>

          <div className="terminal-body">
            <p>
              <span className="terminal-green">➜</span> whoami
            </p>
            <h3>DevOps Engineer</h3>

            <p>
              <span className="terminal-green">➜</span> experience
            </p>
            <h3>1 Year</h3>

            <p>
              <span className="terminal-green">➜</span> technologies
            </p>
            <div className="terminal-tags">
              <span>AWS</span>
              <span>Docker</span>
              <span>Linux</span>
              <span>Jenkins</span>
              <span>Kubernetes</span>
            </div>

            <p className="terminal-last">
              <span className="terminal-green">➜</span> Ready to deploy_
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section container">
        <div className="section-label">01 / ABOUT ME</div>
        <h2>
          Passionate about
          <br />
          <span>automation and cloud.</span>
        </h2>

        <p className="section-description">
          I work as a DevOps Engineer at INDO SAKURA SOFTWARE PRIVATE LIMITED.
          I have practical experience with cloud infrastructure, Linux server
          administration, containerization, deployment, and CI/CD workflows.
          I enjoy learning new technologies and improving deployment
          processes.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section container">
        <div className="section-label">02 / TECHNICAL SKILLS</div>
        <h2>
          Tools I work <span>with.</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div className="skill-card" key={skill.name}>
                <Icon size={25} />
                <h3>{skill.name}</h3>
              </div>
            );
          })}
        </div>

        <p className="skills-note">
          Basic knowledge: Microsoft Azure and Google Cloud Platform.
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="section container">
        <div className="section-label">03 / EXPERIENCE</div>
        <h2>
          My professional <span>journey.</span>
        </h2>

        <div className="experience-card">
          <div className="experience-top">
            <div>
              <h3>DevOps Engineer</h3>
              <p>INDO SAKURA SOFTWARE PRIVATE LIMITED</p>
            </div>
            <span className="experience-date">2026 – Present</span>
          </div>

          <ul>
            <li>Managing AWS cloud infrastructure and Linux servers.</li>
            <li>Working with Docker containers and application deployments.</li>
            <li>Managing Git repositories and CI/CD workflows.</li>
            <li>Configuring Nginx, domains, and SSL certificates.</li>
            <li>Monitoring applications and troubleshooting server issues.</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section container">
        <div className="section-label">04 / PROJECTS</div>
        <h2>
          Selected <span>work.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.title}>
              <div className="project-number">
                PROJECT 0{index + 1}
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="skills-note">
          Update these project descriptions to match work you have actually
          completed before publishing your portfolio.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="section container contact-section">
        <div className="section-label">05 / CONTACT</div>

        <h2>
          Let's build something
          <br />
          <span>great together.</span>
        </h2>

        <p>
          I'm interested in DevOps opportunities and connecting with
          professionals in the cloud and automation space.
        </p>

        <a
          href="mailto:poornimadyamanna@gmail.com"
          className="primary-button"
        >
          Get In Touch <ArrowUpRight size={18} />
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p>© 2026 Poornima. All rights reserved.</p>

          <div>
            <a
              href="https://github.com/poornimadyamanna"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/poornima-d-624514259?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
