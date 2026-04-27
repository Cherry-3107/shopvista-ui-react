import "./TrustBar.css";

const PARTNERS = ["CityOS", "MuniTech", "PublicNet", "GovCloud", "CivicPro", "StateLink"];

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="trust-bar__inner">

        <p className="trust-bar__label">Trusted by</p>

        {PARTNERS.map((name) => (
          <span key={name} className="trust-bar__logo">
            {name}
          </span>
        ))}

      </div>
    </div>
  );
}