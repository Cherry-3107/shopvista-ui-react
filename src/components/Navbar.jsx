  import { useState, useEffect } from "react";
import "./Navbar.css";

// Links array — label shown in the UI, id of the target section
const NAV_LINKS = [
  { label: "Features", sectionId: "features" },
  { label: "Products", sectionId: "products" },
  { label: "Stats",    sectionId: "stats"    },
  { label: "About",    sectionId: "about"    },
];

export default function Navbar() {
  // Track whether the user has scrolled so we can add a shadow
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Clean up the listener when the component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth-scroll to any section by its id
  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">

        {/* Brand */}
        <a href="/" className="navbar__brand">
          e<span className="navbar__brand-accent">Gov</span>
        </a>

        {/* Nav links + CTA */}
        <div className="navbar__links">
          {NAV_LINKS.map(({ label, sectionId }) => (
            <button
              key={label}
              className="navbar__link"
              onClick={() => scrollToSection(sectionId)}
            >
              {label}
            </button>
          ))}

          {/* CTA button — uses global .btn-primary + local .navbar__cta */}
          <button
            className="btn-primary navbar__cta"
            onClick={() => scrollToSection("cta")}
          >
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
}