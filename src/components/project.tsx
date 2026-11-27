import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export interface ProjectItem {
  id: string;
  title: string;
  category: "Website Development" | "Software Development";
  desc: string;
  tags: string[];
  img?: string;
  link?: string;
  previewLabel?: string;
}

export default function Project({
  title,
  category,
  desc,
  tags,
  img,
  link,
  previewLabel,
}: ProjectItem) {
  return (
    <motion.article
      layout
      className="project-card"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="project-preview">
        {img ? (
          <img
            src={img}
            alt={title}
            loading="lazy"
            className="project-preview-img"
          />
        ) : (
          <div className="mockup-frame" aria-hidden="true">
            <div className="mockup-topbar">
              <span className="mockup-dot" />
              <span className="mockup-dot" />
              <span className="mockup-dot" />
              <span
                className="mockup-bar"
                style={{ width: "42%", marginLeft: "0.4rem" }}
              />
            </div>
            <div className="mockup-block">
              <span>{previewLabel || "Project Preview Placeholder"}</span>
            </div>
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-top">
          <span className="project-category">{category}</span>
        </div>

        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{desc}</p>

        <div className="project-footer">
          <div className="project-tags">
            {tags.map((tag) => (
              <span key={tag} className="pill-tag">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={link || "#contact"}
            target={link ? "_blank" : undefined}
            rel={link ? "noopener noreferrer" : undefined}
            className="project-link-btn"
          >
            <span>{link ? "View Project" : "Details"}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
