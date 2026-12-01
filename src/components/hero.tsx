import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    num: "01",
    title: "Website Development",
    desc: "Fast, responsive sites crafted to build trust and convert visitors.",
    href: "#work",
  },
  {
    num: "02",
    title: "Software Development",
    desc: "Custom web apps, dashboards, and APIs tailored to your workflow.",
    href: "#work",
  },
  {
    num: "03",
    title: "Direct Collaboration",
    desc: "Clear scope, thoughtful design, and reliable delivery from start to launch.",
    href: "#contact",
  },
];

export default function Hero() {
  return (
    <section id="about" className="hero-section">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src="/glass-donut.png"
          alt=""
          className="hero-bg-image"
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="section-container">
        <div className="hero-layout">
          <motion.div
            className="hero-main"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >

            <h1 style={{ fontWeight: "500" }} className="hero-title">
              Digital products built for{" "}
              <span className="hero-title-accent">clarity, speed,</span> and
              lasting impact.
            </h1>

            <p className="hero-desc">
              We partner with founders and businesses to design and engineer
              high-converting websites and dependable custom software.
            </p>

            <div className="hero-actions">
              <a
                // style={{ background: "salmon" }} 
                href="#work" className="btn-primary">
                <span>Get Started</span>
                <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="btn-secondary">
                <span>Start a Conversation</span>
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="hero-panel"
            aria-label="Core capabilities"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          >
            {PILLARS.map((item) => (
              <a key={item.num} href={item.href} className="hero-pillar">
                <div className="hero-pillar-head">
                  <span className="hero-pillar-num">{item.num}</span>
                  <ArrowUpRight size={15} className="hero-pillar-arrow" />
                </div>
                <h2 className="hero-pillar-title">{item.title}</h2>
                <p className="hero-pillar-desc">{item.desc}</p>
              </a>
            ))}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
