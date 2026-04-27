import './StatsBar.css'

const STATS = [
  { number: "1,200+", label: "Cities & Municipalities" },
  { number: "40M+",   label: "Citizens Served"         },
  { number: "98.7%",  label: "Uptime Guarantee"        },
  { number: "4.9★",   label: "Average Rating"          },
];

export default function StatsBar() {
  return (
    <section id="stats" className="stats-bar" aria-label="eGov key statistics">
      <div className="stats-bar__inner">
        {STATS.map(({ number, label }) => (
          <div key={label} className="stats-bar__item">
            <div className="stats-bar__number">{number}</div>
            <div className="stats-bar__label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}