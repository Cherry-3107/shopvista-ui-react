import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">

      {/* Decorative background blobs — purely visual */}
      <div className="hero__blob-top-right"    aria-hidden="true" />
      <div className="hero__blob-bottom-left"  aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__row">

          {/* ── Left: copy ──────────────────────────────────── */}
          <div className="hero__text hero-text">

            {/* Announcement pill */}
            <span className="hero__badge">
              ✦ New — eGov 2025 Platform
            </span>

            {/* Main headline */}
            <h1 id="hero-heading" className="hero__headline">
              Smarter Government,<br />
              <span className="hero__headline-accent">Better Lives.</span>
            </h1>

            {/* Supporting paragraph */}
            <p className="hero__description">
              eGov delivers digital-first solutions for public services —
              faster permits, transparent records, and seamless citizen
              interactions, all in one platform.
            </p>

            {/* CTA buttons */}
            <div className="hero__actions hero-actions">
              <button className="btn-primary">Start Free Trial →</button>
              <button className="btn-outline">▶ Watch Demo</button>
            </div>

          </div>

          {/* ── Right: image + floating badges ─────────────── */}
          <div className="hero__image-col stat-float">

            <img
              className="hero__image"
              src="https://via.placeholder.com/680x420/dbeafe/1a6eff?text=eGov+Dashboard"
              alt="eGov platform dashboard preview"
              width="680"
              height="420"
              loading="eager"
            />

            {/* Floating badge — Cities Served */}
            <div className="hero__stat-badge hero__stat-badge--cities">
              <span
                className="hero__stat-icon"
                style={{ background: "#ffe4e4" }}
                aria-hidden="true"
              >
                🏛️
              </span>
              <div>
                <div className="hero__stat-number">1,200+</div>
                <div className="hero__stat-label">Cities Served</div>
              </div>
            </div>

            {/* Floating badge — Uptime SLA */}
            <div className="hero__stat-badge hero__stat-badge--uptime">
              <span
                className="hero__stat-icon"
                style={{ background: "#dcfce7" }}
                aria-hidden="true"
              >
                ✅
              </span>
              <div>
                <div className="hero__stat-number">98.7%</div>
                <div className="hero__stat-label">Uptime SLA</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}