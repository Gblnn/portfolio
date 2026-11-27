import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Globe, Mail } from "lucide-react";
import Hero from "@/components/hero";
import Nav from "@/components/nav";
import Project, { ProjectItem } from "@/components/project";

type FilterOption = "All" | "Website Development" | "Software Development";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Website Development",
  "Software Development",
];

// Replace these placeholder items with your real projects later.
const PROJECTS: ProjectItem[] = [
  {
    id: "web-1",
    title: "Modern SaaS Marketing Website",
    category: "Website Development",
    desc: "Placeholder description: Designed and built a high-converting landing page and CMS-backed blog with fast page loads and clean mobile responsiveness.",
    tags: ["React", "TypeScript", "SEO"],
    previewLabel: "Website Screenshot Placeholder",
  },
  {
    id: "web-2",
    title: "E-Commerce Storefront & Checkout",
    category: "Website Development",
    desc: "Placeholder description: Custom storefront focused on effortless product discovery, streamlined cart flow, and Stripe payment integration.",
    tags: ["Next.js", "Stripe", "UI/UX"],
    previewLabel: "Storefront Preview Placeholder",
  },
  {
    id: "sw-1",
    title: "Operations & Client Portal",
    category: "Software Development",
    desc: "Placeholder description: Full-stack web application for managing client requests, invoices, and real-time project milestones in one place.",
    tags: ["TypeScript", "Node.js", "PostgreSQL"],
    previewLabel: "Dashboard UI Placeholder",
  },
  {
    id: "sw-2",
    title: "Automated Reporting & API Service",
    category: "Software Development",
    desc: "Placeholder description: Custom backend service that syncs third-party data sources and generates scheduled PDF/CSV reports for stakeholders.",
    tags: ["Python", "REST API", "Automation"],
    previewLabel: "Software Architecture Placeholder",
  },
];

const SERVICES = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Clean, responsive websites built to present your brand clearly, load fast on every device, and turn visitors into inquiries.",
    items: ["Company Websites", "Landing Pages", "E-Commerce", "Performance & SEO"],
  },
  {
    icon: Code2,
    title: "Software Development",
    desc: "Tailored web applications, internal dashboards, and APIs engineered to automate workflows and solve real business problems.",
    items: ["Web Applications", "Client Portals", "REST APIs", "Workflow Automation"],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    desc: "We align on your goals, timeline, and core requirements so there are no surprises.",
  },
  {
    step: "02",
    title: "Design & Build",
    desc: "I craft a clean interface and reliable codebase with regular progress check-ins.",
  },
  {
    step: "03",
    title: "Launch & Support",
    desc: "Smooth deployment, thorough testing, and ongoing support as your needs grow.",
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <div className="portfolio-shell">
      <div className="ambient-glow" aria-hidden="true" />
      <Nav />

      <main>
        <Hero />

        {/* Services Section */}
        <section id="services" className="section-block">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">What I Do</span>
              <h2 className="section-title">
                Focused on two things done well.
              </h2>
              <p className="section-subtitle">
                Whether you need a sharp online presence or custom software to
                run your operations, I keep the process straightforward.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="service-card">
                    <div className="service-icon">
                      <Icon size={22} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.desc}</p>
                    <ul className="service-list">
                      {service.items.map((item) => (
                        <li key={item} className="pill-tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section id="work" className="section-block">
          <div className="section-container">
            <div className="work-header-row">
              <div className="section-header">
                <span className="section-eyebrow">Selected Work</span>
                <h2 className="section-title">Recent projects</h2>
                <p className="section-subtitle">
                  A curated mix of website and software projects. Placeholder
                  cards below are ready for your real case studies.
                </p>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Project categories">
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option)}
                      className={`filter-tab ${
                        isActive ? "filter-tab-active" : ""
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="work-filter-pill"
                          className="filter-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="filter-tab-label">
                        {option === "All"
                          ? "All"
                          : option === "Website Development"
                          ? "Websites"
                          : "Software"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="projects-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <Project key={project.id} {...project} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section-block">
          <div className="section-container">
            <div className="section-header">
              <span className="section-eyebrow">How We Work</span>
              <h2 className="section-title">Simple, predictable delivery</h2>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="process-card">
                  <div className="process-step">{item.step}</div>
                  <h3 className="process-title">{item.title}</h3>
                  <p className="process-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-block">
          <div className="section-container">
            <div className="contact-card">
              <span className="section-eyebrow">Get in Touch</span>
              <h2 className="section-title">Have a project in mind?</h2>
              <p className="section-subtitle">
                Tell me a bit about what you&apos;re building and your timeline.
                I&apos;ll get back to you within 24 hours.
              </p>

              <div className="contact-actions">
                <a
                  href="mailto:hello@yourdomain.com"
                  className="btn-primary"
                >
                  <Mail size={17} />
                  <span>Send an Email</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <span>&copy; {new Date().getFullYear()} YourName. All rights reserved.</span>
          <div className="footer-links">
            <a href="#about">Back to top</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
