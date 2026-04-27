import './Features.css'
const FEATURES = [
  {
    icon: "🔒",
    iconBg: "#eff6ff",
    iconColor: "#1a6eff",
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with end-to-end encryption, role-based access control, and full audit trails.",
  },
  {
    icon: "⚡",
    iconBg: "#f0fdf4",
    iconColor: "#16a34a",
    title: "Real-Time Processing",
    description:
      "Permit approvals and public records requests handled in minutes, not weeks, with automated workflows.",
  },
  {
    icon: "👥",
    iconBg: "#fff7ed",
    iconColor: "#ea580c",
    title: "Citizen Self-Service",
    description:
      "Residents manage requests, payments, and documents 24/7 through a clean, accessible web portal.",
  },
  {
    icon: "📊",
    iconBg: "#faf5ff",
    iconColor: "#9333ea",
    title: "Live Analytics",
    description:
      "Interactive dashboards give administrators real-time visibility into service demand and performance.",
  },
  {
    icon: "📱",
    iconBg: "#fff1f2",
    iconColor: "#e11d48",
    title: "Mobile-First Design",
    description:
      "Fully responsive interfaces work seamlessly on any device — phone, tablet, or desktop kiosk.",
  },
  {
    icon: "🔌",
    iconBg: "#eff6ff",
    iconColor: "#0284c7",
    title: "Open Integrations",
    description:
      "Connect with GIS, financial, and legacy systems through our RESTful API and 60+ pre-built connectors.",
  },
];

/* ── FeatureCard — renders a single card */
function FeatureCard({ icon, iconBg, iconColor, title, description }) {
  return (
    <article className="feature-card">
      {/* Coloured icon box */}
      <div
        className="feature-card__icon"
        style={{ background: iconBg, color: iconColor }}
        aria-hidden="true"
      >
        {icon}
      </div>

      <h3 className="feature-card__title">{title}</h3>
      <p  className="feature-card__description">{description}</p>
    </article>
  );
}

/* ── Features section ─────────────────────────────────────── */
export default function Features() {
  return (
    <section id="features" className="features" aria-labelledby="features-heading">
      <div className="features__container">

        {/* Section header */}
        <div className="features__header">
          <div className="features__header-left">
            <p className="section-label">Why eGov</p>
            <h2 id="features-heading" className="section-title">
              Built for the way government works
            </h2>
          </div>
          <p className="features__header-subtitle section-subtitle">
            From permit tracking to public dashboards, every feature is
            designed around real civic workflows and compliance requirements.
          </p>
        </div>

        {/* Feature cards */}
        <div className="features__grid">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

      </div>
    </section>
  );
}