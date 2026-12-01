import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const ActiveSectionContext = createContext<{
  activeSection: string;
  setActiveSection: (section: string) => void;
}>({
  activeSection: "about",
  setActiveSection: () => { },
});

export function ActiveSectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll(
      "#about, #services, #work, #contact"
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <ActiveSectionContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export default function Nav() {
  const { activeSection } = useContext(ActiveSectionContext);

  return (
    <>
      <header className="site-nav">
        <div className="site-nav-inner">
          <a href="#about" className="brand-mark">
            <span>Gblnn</span>
            <span className="brand-dot" aria-hidden="true" />
          </a>

          <nav className="desktop-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "nav-link-active" : ""
                  }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link to="/onboarding"
            style={{ background: 'crimson', color: "white" }}
            className="btn-primary btn-sm nav-cta">
            Start a Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </header>

      <motion.nav
        className="mobile-nav"
        aria-label="Mobile"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-item ${isActive ? "mobile-nav-item-active" : ""
                }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-pill"
                  className="mobile-nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="mobile-nav-label">{item.label}</span>
            </a>
          );
        })}
      </motion.nav>
    </>
  );
}
