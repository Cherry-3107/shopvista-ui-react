import './Footer.css'

const FOOTER_LINKS = {
  Product:   ["Features", "Pricing", "Changelog", "Roadmap"],
  Resources: ["Documentation", "API Reference", "Case Studies", "Blog"],
  Company:   ["About", "Careers", "Press", "Contact"],
  Legal:     ["Privacy", "Terms", "Security"],
};

// Social icon buttons — label is used for aria-label
const SOCIAL_LINKS = [
  { label: "Twitter / X", icon: "𝕏" },
  { label: "LinkedIn",    icon: "in" },
  { label: "GitHub",      icon: "gh" },
  { label: "YouTube",     icon: "▶" },
];

export default function Footer() {
  return (
    <footer id="about" className="footer" aria-label="Site footer">
      <div className="footer__container">

        {/* ── Main columns ──────────────────────────────────── */}
        <div className="footer__columns">

          {/* Brand + tagline + socials */}
          <div className="footer__brand-col">
            <div className="footer__logo">
              e<span className="footer__logo-accent">Gov</span>
            </div>

            <p className="footer__tagline">
              Empowering governments with modern digital infrastructure
              to deliver fast, transparent, and citizen-centred services.
            </p>

            {/* Social links */}
            <div className="footer__social">
              {SOCIAL_LINKS.map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  className="footer__social-link"
                  aria-label={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className="footer__link-col">
              <p className="footer__col-heading">{heading}</p>
              {links.map((linkText) => (
                <a key={linkText} href="#" className="footer__link">
                  {linkText}
                </a>
              ))}
            </div>
          ))}

        </div>

        {/* ── Copyright bar ─────────────────────────────────── */}
        <div className="footer__bottom">
          <span>© 2025 eGov Platform, Inc. All rights reserved.</span>
          <span>Made with ♥ for civic innovation</span>
        </div>

      </div>
    </footer>
  );
}