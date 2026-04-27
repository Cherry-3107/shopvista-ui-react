import './CTA.css'

export default function CTA() {
  return (
    <section id="cta" className="cta" aria-labelledby="cta-heading">
      <div className="cta__container">
        <div className="cta__card">

          {/* Decorative rings — purely visual */}
          <div className="cta__ring-1" aria-hidden="true" />
          <div className="cta__ring-2" aria-hidden="true" />

          {/* Content row */}
          <div className="cta__inner">

            {/* Left: headline + supporting text */}
            <div className="cta__text">
              <h2 id="cta-heading" className="cta__heading">
                Ready to modernise your city's services?
              </h2>
              <p className="cta__description">
                Join over 1,200 governments already using eGov to reduce
                paperwork, cut costs, and deliver better outcomes for citizens.
              </p>
            </div>

            {/* Right: action buttons */}
            <div className="cta__buttons">
              <button className="btn-cta-white">Get Started Free</button>
              <button className="btn-cta-ghost">Talk to Sales</button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}