import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  Copy,
  Mail,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface QuizOption {
  label: string;
  hint: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  subtitle: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "type",
    question: "What are we building together?",
    subtitle: "Pick the option that best matches your project.",
    options: [
      {
        label: "Website Development",
        hint: "Marketing site, landing page, or online storefront",
      },
      {
        label: "Software Development",
        hint: "Custom web app, client portal, dashboard, or API",
      },
      {
        label: "Both Website & Software",
        hint: "Public-facing website paired with a custom application",
      },
      {
        label: "Not Sure Yet",
        hint: "I have a goal in mind and need help choosing the right approach",
      },
    ],
  },
  {
    id: "stage",
    question: "What stage is the project currently in?",
    subtitle: "This helps determine how we kick things off.",
    options: [
      {
        label: "Starting from Scratch",
        hint: "Brand new idea, no existing site or codebase yet",
      },
      {
        label: "Redesign or Rebuild",
        hint: "Replacing or modernizing an outdated website or tool",
      },
      {
        label: "Extending an Existing Product",
        hint: "Adding new features, integrations, or performance fixes",
      },
      {
        label: "Designs / Specs Ready",
        hint: "Wireframes, Figma files, or technical specs are prepared",
      },
    ],
  },
  {
    id: "goal",
    question: "What is your main goal for this project?",
    subtitle: "Everything will be prioritized around this outcome.",
    options: [
      {
        label: "Win More Clients & Leads",
        hint: "Clear messaging, credibility, and higher conversions",
      },
      {
        label: "Launch an MVP Quickly",
        hint: "Get a reliable first version into users' hands",
      },
      {
        label: "Automate Internal Workflows",
        hint: "Replace manual spreadsheets or repetitive tasks",
      },
      {
        label: "Improve Speed & Reliability",
        hint: "Cleaner UX, faster load times, and fewer bugs",
      },
    ],
  },
  {
    id: "timeline",
    question: "What is your target timeline?",
    subtitle: "An estimate is totally fine.",
    options: [
      {
        label: "Urgent (2–4 weeks)",
        hint: "Focused scope with a fast turnaround",
      },
      {
        label: "Standard (1–2 months)",
        hint: "Balanced pace for design, build, and testing",
      },
      {
        label: "Flexible (2–3+ months)",
        hint: "Larger build or phased milestone delivery",
      },
      {
        label: "Just Exploring",
        hint: "Planning ahead for an upcoming quarter",
      },
    ],
  },
  {
    id: "budget",
    question: "What budget range do you have in mind?",
    subtitle: "Helps us recommend the right scope and architecture.",
    options: [
      {
        label: "Under $2,500",
        hint: "Focused landing page, small site, or targeted script",
      },
      {
        label: "$2,500 – $5,000",
        hint: "Multi-page website or lightweight custom web app",
      },
      {
        label: "$5,000 – $10,000",
        hint: "Full custom website or feature-rich software product",
      },
      {
        label: "$10,000+",
        hint: "End-to-end platform, integrations, and ongoing support",
      },
    ],
  },
  {
    id: "design",
    question: "How would you like to handle design?",
    subtitle: "Last question—almost done.",
    options: [
      {
        label: "Full Custom Design + Build",
        hint: "Tailored UI/UX crafted from the ground up",
      },
      {
        label: "Clean, Minimal System",
        hint: "Streamlined layout focused on speed and clarity",
      },
      {
        label: "I Have Designs Ready",
        hint: "Ready to hand off Figma files or brand guidelines",
      },
      {
        label: "Open to Recommendation",
        hint: "Happy to go with what fits my goals best",
      },
    ],
  },
];

export default function Onboarding() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isComplete = stepIndex >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[stepIndex];
  const progressPercent = isComplete
    ? 100
    : Math.round(((stepIndex + 1) / QUESTIONS.length) * 100);

  function handleSelect(optionLabel: string) {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionLabel }));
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
    setAnswers({});
    setStepIndex(0);
    setCopied(false);
  }

  function buildSummaryText() {
    return QUESTIONS.map(
      (q) => `${q.question}\n→ ${answers[q.id] || "Not specified"}`
    ).join("\n\n");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  const mailtoHref = `mailto:hello@yourdomain.com?subject=${encodeURIComponent(
    `New Project Inquiry: ${answers.type || "Website / Software"}`
  )}&body=${encodeURIComponent(
    `Hi,\n\nHere is a quick summary of my project requirements:\n\n${buildSummaryText()}\n\nLooking forward to hearing from you!`
  )}`;

  return (
    <div className="portfolio-shell">
      <div className="ambient-glow" aria-hidden="true" />

      <header className="site-nav">
        <div className="site-nav-inner">
          <Link to="/" className="brand-mark">
            <ChevronLeft size={16} />
            <span>Back</span>
          </Link>

          <span className="quiz-step-counter">
            {isComplete
              ? "Complete"
              : `Question ${stepIndex + 1} of ${QUESTIONS.length}`}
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
                  Step {stepIndex + 1} / {QUESTIONS.length}
                </span>
                <h1 className="quiz-question">{currentQuestion.question}</h1>
                <p className="quiz-subtitle">{currentQuestion.subtitle}</p>

                <div className="quiz-options" role="radiogroup" aria-label={currentQuestion.question}>
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = answers[currentQuestion.id] === option.label;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelect(option.label)}
                        className={`quiz-option ${isSelected ? "quiz-option-selected" : ""
                          }`}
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
                      <ArrowLeft size={15} />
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
                <span className="section-eyebrow">Project Brief Ready</span>
                <h1 className="quiz-question">
                  Thanks! Here&apos;s your project snapshot.
                </h1>
                <p className="quiz-subtitle">
                  Send this summary directly via email and we&apos;ll reply
                  within 24 hours with next steps.
                </p>

                <div className="quiz-summary-card">
                  {QUESTIONS.map((q) => (
                    <div key={q.id} className="quiz-summary-row">
                      <span className="quiz-summary-q">{q.question}</span>
                      <span className="quiz-summary-a">
                        {answers[q.id] || "Not specified"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="quiz-summary-actions">
                  <a href={mailtoHref} className="btn-primary">
                    <Mail size={17} />
                    <span>Send Brief via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-secondary"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? "Copied!" : "Copy Summary"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="quiz-back-btn"
                  >
                    <RotateCcw size={15} />
                    <span>Retake quiz</span>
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
