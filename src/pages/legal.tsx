import { useEffect } from "react";
import { ArrowLeft, FileText, ShieldCheck, Cookie, Scale } from "lucide-react";
import { Link } from "react-router-dom";

const LEGAL_SECTIONS = [
  { id: "terms", label: "Terms of Service" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "cookies", label: "Cookie Disclosure" },
  { id: "disclaimers", label: "Disclaimers" },
];

export default function Legal() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="portfolio-shell">
      <div className="ambient-glow" aria-hidden="true" />

      <header className="site-nav">
        <div className="site-nav-inner">
          <Link to="/" className="brand-mark">
            <span>Gblnn</span>
            <span className="brand-dot" aria-hidden="true" />
          </Link>

          <Link to="/" className="btn-secondary btn-sm">
            <ArrowLeft size={15} />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </header>

      <main className="legal-main">
        <div className="section-container">
          <div className="legal-header">
            <span className="section-eyebrow">Legal &amp; Disclosures</span>
            <h1 className="section-title">Terms, Privacy &amp; Policies</h1>
            <p className="section-subtitle">
              Standard agreements and disclosures governing the use of this
              website and independent website &amp; software development
              services. Last updated: November 27, 2026.
            </p>

            <nav className="legal-toc" aria-label="Legal sections">
              {LEGAL_SECTIONS.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="pill-tag legal-toc-link">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="legal-stack">
            {/* Terms of Service */}
            <section id="terms" className="legal-card">
              <div className="legal-card-head">
                <div className="service-icon">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="legal-card-title">
                    1. Terms of Service &amp; Client Engagement
                  </h2>
                  <p className="legal-card-meta">
                    Applies to website development, software engineering, and
                    consulting services.
                  </p>
                </div>
              </div>

              <div className="legal-prose">
                <h3>1.1 Scope of Work</h3>
                <p>
                  All website and software development projects are governed by a
                  written proposal, statement of work (SOW), or project
                  agreement specifying deliverables, timelines, milestones, and
                  fees. Any work outside the agreed scope requires a written
                  change request and may adjust the project timeline and cost.
                </p>

                <h3>1.2 Fees, Deposits &amp; Payment</h3>
                <p>
                  Unless otherwise agreed in writing, projects typically require
                  an upfront deposit before work begins, with remaining
                  balances tied to agreed milestones or final delivery. Invoices
                  are due within 14 days of issuance. Late payments may pause
                  active development or delay final deployment.
                </p>

                <h3>1.3 Intellectual Property &amp; Ownership</h3>
                <p>
                  Upon receipt of full payment, the client receives full
                  ownership and rights to the custom deliverables created
                  specifically for their project. The developer retains rights
                  to pre-existing code libraries, reusable utilities, frameworks,
                  and open-source components (which remain subject to their
                  respective licenses). Unless covered by a separate
                  non-disclosure agreement (NDA), the developer reserves the
                  right to showcase non-confidential work in this portfolio.
                </p>

                <h3>1.4 Client Responsibilities &amp; Revision Policies</h3>
                <p>
                  Clients agree to provide timely feedback, required brand
                  assets, copy, and access to necessary third-party accounts so
                  milestones stay on schedule. Revision policies differ by
                  engagement type as outlined below unless specified otherwise in
                  your Statement of Work:
                </p>
                <p>
                  <strong>Website Development Revisions:</strong> Each website
                  project includes up to two (2) consolidated rounds of
                  revisions per milestone (e.g., design/layout review and
                  pre-launch staging review). Covered revisions include copy
                  updates, styling refinements, color/typography adjustments,
                  and responsive layout tweaks within the original brief.
                  Feedback should be submitted in a single consolidated list per
                  round. Additional revision rounds, new pages, or structural
                  redesigns after milestone sign-off are scoped as a change
                  request.
                </p>
                <p>
                  <strong>Software Development Revisions &amp; Bug Fixes:</strong>{" "}
                  Software engagements follow agreed technical specifications
                  and acceptance criteria. During each milestone&apos;s User
                  Acceptance Testing (UAT) window, adjustments needed to meet
                  the agreed specification are included. Following final
                  deployment, a 14-day bug-fix warranty covers defects in the
                  delivered code relative to the original spec at no extra
                  charge. New features, database/architecture changes, or issues
                  caused by third-party APIs or client-side modifications are
                  quoted separately or handled under a maintenance retainer.
                </p>

                <h3>1.5 Warranties &amp; Limitation of Liability</h3>
                <p>
                  Deliverables are tested against modern browsers and agreed
                  specifications at launch. Except as required by law, services
                  are provided &ldquo;as is&rdquo; without implied warranties of
                  merchantability or fitness for a particular purpose. Total
                  liability for any claim arising out of services shall not
                  exceed the total fees paid by the client for the specific
                  project.
                </p>

                <h3>1.6 Termination &amp; Governing Law</h3>
                <p>
                  Either party may terminate an engagement with written notice.
                  Upon termination, the client is responsible for payment of all
                  work completed up to the termination date. These terms are
                  governed by the laws of [Your Jurisdiction / Country].
                </p>
              </div>
            </section>

            {/* Privacy Policy */}
            <section id="privacy" className="legal-card">
              <div className="legal-card-head">
                <div className="service-icon">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h2 className="legal-card-title">2. Privacy Policy</h2>
                  <p className="legal-card-meta">
                    How visitor and client inquiry data is handled.
                  </p>
                </div>
              </div>

              <div className="legal-prose">
                <h3>2.1 Information Collected</h3>
                <p>
                  When you reach out via email or project inquiry links, we
                  collect the information you voluntarily provide—such as your
                  name, email address, company name, and project details. Our
                  hosting provider may also log standard technical metadata
                  (such as IP address, browser type, and timestamps) for
                  security and reliability.
                </p>

                <h3>2.2 How Information Is Used</h3>
                <p>
                  Your information is used strictly to respond to your
                  inquiries, prepare project proposals, deliver contracted
                  services, and maintain business records. We do not sell, rent,
                  or trade personal information to third parties.
                </p>

                <h3>2.3 Data Retention &amp; Security</h3>
                <p>
                  We retain inquiry and project records only for as long as
                  necessary to fulfill the purposes outlined above or to comply
                  with legal and tax obligations. Reasonable technical and
                  organizational safeguards are used to protect your data.
                </p>

                <h3>2.4 Your Rights</h3>
                <p>
                  Depending on your jurisdiction (including GDPR or CCPA where
                  applicable), you may request access to, correction of, or
                  deletion of your personal data by emailing{" "}
                  <a href="mailto:hello@yourdomain.com" className="legal-inline-link">
                    hello@yourdomain.com
                  </a>
                  .
                </p>
              </div>
            </section>

            {/* Cookie Disclosure */}
            <section id="cookies" className="legal-card">
              <div className="legal-card-head">
                <div className="service-icon">
                  <Cookie size={20} />
                </div>
                <div>
                  <h2 className="legal-card-title">
                    3. Cookie &amp; Tracking Disclosure
                  </h2>
                  <p className="legal-card-meta">
                    Minimal footprint with no invasive advertising trackers.
                  </p>
                </div>
              </div>

              <div className="legal-prose">
                <p>
                  This portfolio website does not use third-party advertising
                  cookies or cross-site behavioral tracking. Essential technical
                  storage or strictly necessary cookies may be set by the
                  hosting infrastructure to ensure security, load balancing, and
                  reliable delivery. You can control or clear cookies at any
                  time through your browser settings.
                </p>
              </div>
            </section>

            {/* Disclaimers */}
            <section id="disclaimers" className="legal-card">
              <div className="legal-card-head">
                <div className="service-icon">
                  <Scale size={20} />
                </div>
                <div>
                  <h2 className="legal-card-title">
                    4. General Disclaimers &amp; Notices
                  </h2>
                  <p className="legal-card-meta">
                    Third-party links, portfolio examples, and legal notice.
                  </p>
                </div>
              </div>

              <div className="legal-prose">
                <h3>4.1 External Links &amp; Trademarks</h3>
                <p>
                  This site may contain links to external websites, client
                  deployments, or repositories (such as GitHub and LinkedIn). We
                  are not responsible for the content or privacy practices of
                  external sites. Any third-party product names or trademarks
                  referenced belong to their respective owners.
                </p>

                <h3>4.2 Informational Purpose</h3>
                <p>
                  The content on this website is provided for general
                  informational purposes and does not constitute a binding offer
                  until confirmed in a signed project agreement. Nothing on this
                  page constitutes formal legal advice; consult qualified legal
                  counsel for jurisdiction-specific compliance requirements.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} YourName. All rights reserved.
          </span>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <a href="#terms">Terms</a>
            <a href="#privacy">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
