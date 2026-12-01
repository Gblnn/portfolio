import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  Download,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface QuizOption {
  id: string;
  label: string;
  hint: string;
  price: number;
  isNone?: boolean;
}

interface QuizQuestion {
  id: string;
  question: string;
  subtitle: string;
  removable?: boolean;
  options: QuizOption[];
}

const Q_TYPE: QuizQuestion = {
  id: "type",
  question: "What are we building?",
  subtitle: "Your choice tailors the remaining questions and base estimate.",
  removable: false,
  options: [
    {
      id: "landing",
      label: "Landing Page",
      hint: "Focused single-page site designed to convert visitors",
      price: 800,
    },
    {
      id: "website",
      label: "Full Business Website",
      hint: "Multi-page site, CMS/blog, or online storefront",
      price: 1800,
    },
    {
      id: "software",
      label: "Custom Web App",
      hint: "Client portal, internal dashboard, SaaS, or API tool",
      price: 3200,
    },
    // {
    //   id: "both",
    //   label: "Website + Software",
    //   hint: "Public marketing site paired with a custom web application",
    //   price: 4200,
    // },
  ],
};

const WEBSITE_QUESTIONS: Record<string, QuizQuestion[]> = {
  landing: [
    {
      id: "site_scope",
      question: "How many sections does your landing page need?",
      subtitle: "More sections allow deeper storytelling and social proof.",
      removable: false,
      options: [
        {
          id: "essential",
          label: "Essential (3–5 Sections)",
          hint: "Hero, services/value prop, work preview, and contact",
          price: 0,
        },
        {
          id: "expanded",
          label: "Expanded (6–8 Sections)",
          hint: "Adds testimonials, FAQ, pricing, or feature breakdowns",
          price: 350,
        },
        {
          id: "subpages",
          label: "Landing + Legal",
          hint: "Includes dedicated policy, onboarding, or confirmation pages",
          price: 600,
        },
      ],
    },
  ],
  website: [
    {
      id: "site_scope",
      question: "How large will the website be?",
      subtitle: "Estimate the number of unique page templates.",
      removable: false,
      options: [
        {
          id: "core_5",
          label: "Up to 5 Core Pages",
          hint: "Home, About, Services, Work, Contact",
          price: 0,
        },
        {
          id: "mid_12",
          label: "6–12 Pages",
          hint: "Multiple service pages, case studies, and resource hubs",
          price: 750,
        },
        {
          id: "large_12plus",
          label: "12+ Pages / Full Site",
          hint: "Multi-department or content-heavy architecture",
          price: 1400,
        },
      ],
    },
  ],
};

const SHARED_WEB_FOLLOWUPS: QuizQuestion[] = [
  {
    id: "site_design",
    question: "What level of visual design & motion do you want?",
    subtitle: "Sets the visual polish and interactivity of your site.",
    removable: false,
    options: [
      {
        id: "minimal",
        label: "Clean Minimal System",
        hint: "Fast, proven layout focused on clarity and readability",
        price: 0,
      },
      {
        id: "custom_ui",
        label: "Custom Branded UI/UX",
        hint: "Tailored visual direction, custom components, and icons",
        price: 650,
      },
      {
        id: "motion_rich",
        label: "Interactive & Motion-Rich",
        hint: "Bespoke scroll choreography, transitions, and visual polish",
        price: 1100,
      },
    ],
  },
  {
    id: "site_features",
    question: "Which website capability do you need?",
    subtitle: "Optional—skip if you only need a clean informational site.",
    removable: true,
    options: [
      {
        id: "lead_form",
        label: "Lead Capture & Email Routing",
        hint: "Clean contact flow or interactive project brief",
        price: 150,
      },
      {
        id: "cms",
        label: "CMS / Blog Management",
        hint: "Edit articles, case studies, and pages without touching code",
        price: 450,
      },
      {
        id: "booking",
        label: "Booking & Calendar Scheduling",
        hint: "Automated appointment slots and email confirmations",
        price: 600,
      },
      // {
      //   id: "ecommerce",
      //   label: "E-Commerce & Stripe Checkout",
      //   hint: "Product catalog, cart, and secure online payments",
      //   price: 950,
      // },
      {
        id: "none",
        label: "I don't need this",
        hint: "Skip this feature—you can still add it later in the estimate",
        price: 0,
        isNone: true,
      },
    ],
  },
  {
    id: "seo_speed",
    question: "Do you want an SEO & Analytics package?",
    subtitle: "Optional optimization to help clients find you on search.",
    removable: true,
    options: [
      {
        id: "basics",
        label: "Standard Launch Basics",
        hint: "Meta tags, mobile responsiveness, and clean URLs",
        price: 150,
      },
      {
        id: "growth_seo",
        label: "Growth SEO & Analytics",
        hint: "Structured schema, Core Web Vitals tuning, and event tracking",
        price: 400,
      },
      {
        id: "none",
        label: "I don't need this",
        hint: "Skip SEO & analytics—you can add it back at the end",
        price: 0,
        isNone: true,
      },
    ],
  },
  {
    id: "timeline",
    question: "What is your target launch timeline?",
    subtitle: "Priority delivery reserves dedicated sprint capacity.",
    removable: false,
    options: [
      {
        id: "flexible",
        label: "Flexible (6+ weeks)",
        hint: "Relaxed schedule aligned with your content readiness",
        price: 0,
      },
      {
        id: "standard",
        label: "Standard (3–6 weeks)",
        hint: "Balanced pace for design, build, and revisions",
        price: 0,
      },
      {
        id: "rush",
        label: "Priority Rush (1–2 weeks)",
        hint: "Expedited turnaround with dedicated focus",
        price: 550,
      },
    ],
  },
];

const SOFTWARE_QUESTIONS: QuizQuestion[] = [
  {
    id: "sw_core",
    question: "What type of software are we building?",
    subtitle: "Defines the core architecture and user workflows.",
    removable: false,
    options: [
      {
        id: "internal_tool",
        label: "Internal Dashboard / Tool",
        hint: "Operational views, data tables, and team workflows",
        price: 0,
      },
      {
        id: "client_portal",
        label: "Client / Customer Portal",
        hint: "Self-service accounts, file sharing, and milestone tracking",
        price: 800,
      },
      {
        id: "saas_platform",
        label: "Full SaaS / Multi-Tenant App",
        hint: "Subscriptions, organization workspaces, and billing",
        price: 1800,
      },
    ],
  },
  {
    id: "sw_auth",
    question: "What authentication & access control is needed?",
    subtitle: "Optional if your tool is a public or headless utility.",
    removable: true,
    options: [
      {
        id: "basic_auth",
        label: "Standard Email / Password Login",
        hint: "Secure user accounts and password reset",
        price: 250,
      },
      {
        id: "rbac_sso",
        label: "Role-Based Access & OAuth / SSO",
        hint: "Google/GitHub login, admin/member roles, and permissions",
        price: 600,
      },
      {
        id: "none",
        label: "I don't need this",
        hint: "Public tool or headless service without user accounts",
        price: 0,
        isNone: true,
      },
    ],
  },
  {
    id: "sw_integrations",
    question: "What data & third-party integrations are required?",
    subtitle: "Optional—skip if your app doesn't need external integrations.",
    removable: true,
    options: [
      {
        id: "db_only",
        label: "Core Database & REST API",
        hint: "Clean PostgreSQL/SQLite backend tailored to your data",
        price: 300,
      },
      {
        id: "payments_email",
        label: "Stripe Billing & Email Webhooks",
        hint: "Automated invoicing, subscriptions, and notifications",
        price: 650,
      },
      {
        id: "multi_api",
        label: "Third-Party APIs & Automation",
        hint: "CRM/ERP sync, scheduled background jobs, or AI pipelines",
        price: 1100,
      },
      {
        id: "none",
        label: "I don't need this",
        hint: "Skip integrations—you can add them later in the summary",
        price: 0,
        isNone: true,
      },
    ],
  },
  {
    id: "sw_design",
    question: "How should the UI & companion site be handled?",
    subtitle: "Optional—skip if you already have designs or only need an API.",
    removable: true,
    options: [
      {
        id: "clean_ui",
        label: "Clean Functional UI",
        hint: "Minimal, fast, and accessible interface components",
        price: 350,
      },
      {
        id: "custom_plus_site",
        label: "Custom Product UI + Marketing Pages",
        hint: "Bespoke UI plus conversion-ready landing pages",
        price: 1100,
      },
      {
        id: "none",
        label: "I don't need this",
        hint: "Designs are ready or backend-only build",
        price: 0,
        isNone: true,
      },
    ],
  },
  {
    id: "timeline",
    question: "What is your target delivery timeline?",
    subtitle: "Priority delivery reserves dedicated engineering sprints.",
    removable: false,
    options: [
      {
        id: "flexible",
        label: "Flexible (2–3+ months)",
        hint: "Phased rollout with milestone check-ins",
        price: 0,
      },
      {
        id: "standard",
        label: "Standard (1–2 months)",
        hint: "Structured sprints with weekly progress demos",
        price: 0,
      },
      {
        id: "rush",
        label: "Priority Rush (2–4 weeks)",
        hint: "Accelerated MVP delivery",
        price: 900,
      },
    ],
  },
];

function getQuestionsForType(typeId?: string): QuizQuestion[] {
  if (typeId === "landing") {
    return [Q_TYPE, ...WEBSITE_QUESTIONS.landing, ...SHARED_WEB_FOLLOWUPS];
  }
  if (typeId === "website") {
    return [Q_TYPE, ...WEBSITE_QUESTIONS.website, ...SHARED_WEB_FOLLOWUPS];
  }
  if (typeId === "software" || typeId === "both") {
    return [Q_TYPE, ...SOFTWARE_QUESTIONS];
  }
  return [Q_TYPE];
}

function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export default function Onboarding() {
  const [stepIndex, setStepIndex] = useState(0);
  // Maps questionId -> selected optionId (or null if skipped / removed)
  const [selections, setSelections] = useState<Record<string, string | null>>(
    {}
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const selectedTypeId = selections.type ?? undefined;
  const activeQuestions = getQuestionsForType(selectedTypeId);
  const totalSteps = selectedTypeId ? activeQuestions.length : 6;
  const isComplete = Boolean(selectedTypeId) && stepIndex >= activeQuestions.length;
  const currentQuestion = activeQuestions[stepIndex];

  const progressPercent = isComplete
    ? 100
    : Math.round(((stepIndex + 1) / totalSteps) * 100);

  function handleSelect(option: QuizOption) {
    if (!currentQuestion) return;

    setSelections((prev) => {
      const value = option.isNone ? null : option.id;
      if (currentQuestion.id === "type" && prev.type !== option.id) {
        return { type: option.id };
      }
      return { ...prev, [currentQuestion.id]: value };
    });

    setTimeout(() => {
      setStepIndex((prev) => prev + 1);
    }, 180);
  }

  function handleBack() {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  }

  function handleReset() {
    setSelections({});
    setStepIndex(0);
  }

  function handleChangeOption(questionId: string, optionId: string) {
    setSelections((prev) => {
      if (questionId === "type" && prev.type !== optionId) {
        const nextQuestions = getQuestionsForType(optionId);
        const next: Record<string, string | null> = { type: optionId };
        nextQuestions.forEach((q) => {
          if (q.id !== "type") {
            const existing = prev[q.id];
            if (existing === null) {
              next[q.id] = null;
            } else {
              const stillExists = q.options.some(
                (o) => !o.isNone && o.id === existing
              );
              next[q.id] = stillExists ? existing : q.options[0].id;
            }
          }
        });
        return next;
      }
      return { ...prev, [questionId]: optionId };
    });
  }

  function handleRemoveFeature(questionId: string) {
    setSelections((prev) => ({ ...prev, [questionId]: null }));
  }

  function handleRestoreFeature(question: QuizQuestion) {
    const firstActiveOpt =
      question.options.find((o) => !o.isNone) || question.options[0];
    setSelections((prev) => ({ ...prev, [question.id]: firstActiveOpt.id }));
  }

  const lineItems = activeQuestions
    .map((q) => {
      const selectedOptId = selections[q.id];
      if (!selectedOptId) return null;
      const option = q.options.find((o) => !o.isNone && o.id === selectedOptId);
      if (!option) return null;
      return { question: q, option };
    })
    .filter((item): item is { question: QuizQuestion; option: QuizOption } =>
      Boolean(item)
    );

  const removedQuestions = activeQuestions.filter(
    (q) => q.removable && selections[q.id] === null
  );

  const totalPrice = lineItems.reduce((sum, item) => sum + item.option.price, 0);

  function buildSummaryText() {
    const rows = lineItems.map(
      ({ question, option }) =>
        `• ${option.label} (${question.question}) — ${option.price === 0 ? "Included" : formatPrice(option.price)
        }`
    );
    return `${rows.join("\n")}\n\nEstimated Total: ${formatPrice(totalPrice)}`;
  }

  function handleDownloadPdf() {
    window.print();
  }

  const baseTypeLabel =
    Q_TYPE.options.find((o) => o.id === selectedTypeId)?.label ||
    "Website / Software";

  const mailtoHref = `mailto:hello@yourdomain.com?subject=${encodeURIComponent(
    `Moving Forward (${formatPrice(totalPrice)}): ${baseTypeLabel}`
  )}&body=${encodeURIComponent(
    `Hi,\n\nI'd like to move forward with the following project scope and estimate:\n\n${buildSummaryText()}\n\nLet's discuss next steps!`
  )}`;

  return (
    <div className="portfolio-shell">
      <div className="ambient-glow" aria-hidden="true" />

      <header className="site-nav no-print">
        <div className="site-nav-inner">
          <Link to="/" className="brand-mark">
            <ChevronLeft size={16} />
            <span>Back</span>
          </Link>

          <span className="quiz-step-counter">
            {isComplete
              ? `Estimate: ${formatPrice(totalPrice)}`
              : `Question ${stepIndex + 1} of ${totalSteps}`}
          </span>
        </div>

        <div className="quiz-progress-track" aria-hidden="true">
          <motion.div
            className="quiz-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </header>

      <main className="quiz-main">
        <div className="quiz-container">
          <AnimatePresence mode="wait">
            {!isComplete && currentQuestion ? (
              <motion.div
                key={currentQuestion.id}
                className="quiz-stage"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <span className="section-eyebrow">
                  Step {stepIndex + 1} / {totalSteps}
                </span>
                <h1 className="quiz-question">{currentQuestion.question}</h1>
                <p className="quiz-subtitle">{currentQuestion.subtitle}</p>

                <div
                  className="quiz-options"
                  role="radiogroup"
                  aria-label={currentQuestion.question}
                >
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = option.isNone
                      ? selections[currentQuestion.id] === null
                      : selections[currentQuestion.id] === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelect(option)}
                        className={`quiz-option ${isSelected ? "quiz-option-selected" : ""
                          } ${option.isNone ? "quiz-option-skip" : ""}`}
                      >
                        <span className="quiz-option-key">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="quiz-option-text">
                          <span className="quiz-option-label">
                            {option.label}
                          </span>
                          <span className="quiz-option-hint">{option.hint}</span>
                        </span>
                        <span className="quiz-option-price">
                          {option.isNone
                            ? "$0"
                            : currentQuestion.id === "type"
                              ? ` ${formatPrice(option.price)}`
                              : option.price === 0
                                ? "Included"
                                : `+${formatPrice(option.price)}`}
                        </span>
                        {isSelected && (
                          <Check size={17} className="quiz-option-check" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {stepIndex > 0 && (
                  <div className="quiz-footer-nav">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="quiz-back-btn"
                    >
                      <ChevronLeft size={15} />
                      <span>Previous question</span>
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="summary"
                className="quiz-stage"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="print-quote-header">
                  <span className="section-eyebrow">
                    Estimated Project Quote
                  </span>
                  <h1 className="quiz-question">
                    Customize your scope &amp; features.
                  </h1>
                  <p className="quiz-subtitle no-print">
                    Upgrade, downgrade, or remove features below—your total
                    estimate updates live.
                  </p>
                </div>

                <div className="estimate-card">
                  <div className="estimate-list">
                    {lineItems.map(({ question, option }) => {
                      const tierOptions = question.options.filter(
                        (o) => !o.isNone
                      );
                      const currentIdx = tierOptions.findIndex(
                        (o) => o.id === option.id
                      );
                      const prevTier =
                        currentIdx > 0 ? tierOptions[currentIdx - 1] : null;
                      const nextTier =
                        currentIdx >= 0 && currentIdx < tierOptions.length - 1
                          ? tierOptions[currentIdx + 1]
                          : null;

                      const upgradeDelta = nextTier
                        ? nextTier.price - option.price
                        : 0;
                      const downgradeDelta = prevTier
                        ? option.price - prevTier.price
                        : 0;

                      return (
                        <div key={question.id} className="estimate-row">
                          <div className="estimate-row-main">
                            <span className="estimate-row-category">
                              {question.question}
                            </span>
                            <div className="estimate-row-title-wrap">
                              <span className="estimate-row-title">
                                {option.label}
                              </span>
                              <span className="estimate-row-price">
                                {option.price === 0
                                  ? "Included"
                                  : question.id === "type"
                                    ? formatPrice(option.price)
                                    : `+${formatPrice(option.price)}`}
                              </span>
                            </div>

                            <div className="estimate-row-controls no-print">
                              {nextTier && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleChangeOption(question.id, nextTier.id)
                                  }
                                  className="estimate-upgrade-btn"
                                >
                                  <ArrowUpRight size={13} />
                                  <span>
                                    Upgrade to {nextTier.label}
                                    {upgradeDelta > 0
                                      ? ` (+${formatPrice(upgradeDelta)})`
                                      : ""}
                                  </span>
                                </button>
                              )}

                              {prevTier && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleChangeOption(question.id, prevTier.id)
                                  }
                                  className="estimate-downgrade-btn"
                                >
                                  <ArrowDownRight size={13} />
                                  <span>
                                    Downgrade to {prevTier.label}
                                    {downgradeDelta > 0
                                      ? ` (-${formatPrice(downgradeDelta)})`
                                      : ""}
                                  </span>
                                </button>
                              )}

                              {question.removable && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveFeature(question.id)
                                  }
                                  className="estimate-remove-btn"
                                  aria-label={`Remove ${option.label}`}
                                >
                                  <Trash2 size={13} />
                                  <span>Remove</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {removedQuestions.length > 0 && (
                    <div className="estimate-removed-box no-print">
                      <span className="estimate-removed-label">
                        Optional features not included (click to add):
                      </span>
                      <div className="estimate-removed-pills">
                        {removedQuestions.map((q) => {
                          const firstOpt =
                            q.options.find((o) => !o.isNone) || q.options[0];
                          return (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => handleRestoreFeature(q)}
                              className="estimate-restore-pill"
                            >
                              <Plus size={13} />
                              <span>
                                Add {firstOpt.label} (
                                {firstOpt.price > 0
                                  ? `+${formatPrice(firstOpt.price)}`
                                  : "Included"}
                                )
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="estimate-total-bar">
                    <div>
                      <span className="estimate-total-label">
                        Estimated Project Total
                      </span>
                      <span className="estimate-total-note">
                        Approximate range based on selected scope
                      </span>
                    </div>
                    <span className="estimate-total-value">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="quiz-summary-actions no-print">
                  <a href={mailtoHref} className="btn-primary">
                    <span>Move Forward</span>
                    <ArrowRight size={17} />
                  </a>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="btn-secondary"
                  >
                    <Download size={16} />
                    <span>Download Estimate as PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="quiz-back-btn"
                  >
                    <RotateCcw size={15} />
                    <span>Start over</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
