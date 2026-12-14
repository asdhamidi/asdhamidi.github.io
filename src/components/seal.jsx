// A seal of the kind letters were once closed with: my name carved out of a
// small square of ink, असद above and اسد below, set a little crooked as if
// pressed by hand. Hovering it turns it over; the back names what it is,
// मुहर · seal · مہر.
export default function Seal({ size = 40, className = "" }) {
  return (
    <span className={`seal ${className}`} style={{ "--seal": `${size}px` }} tabIndex={0} role="img" aria-label="asad, a seal">
      <span className="seal__card" aria-hidden="true">
        <svg className="seal__face" viewBox="0 0 40 40">
          <rect x="1" y="1" width="38" height="38" rx="3" fill="currentColor" />
          <rect x="3.5" y="3.5" width="33" height="33" rx="1.5" fill="none" stroke="var(--bg)" strokeWidth="0.8" />
          <text x="20" y="18" textAnchor="middle" className="seal__hi" fill="var(--bg)">
            असद
          </text>
          <text x="20" y="33" textAnchor="middle" className="seal__ur" fill="var(--bg)" direction="rtl">
            اسد
          </text>
        </svg>
        <svg className="seal__face seal__back" viewBox="0 0 40 40">
          <rect x="1" y="1" width="38" height="38" rx="3" fill="currentColor" />
          <rect x="3.5" y="3.5" width="33" height="33" rx="1.5" fill="none" stroke="var(--bg)" strokeWidth="0.8" />
          <text x="20" y="14" textAnchor="middle" className="seal__hi seal__hi--sm" fill="var(--bg)">
            मुहर
          </text>
          <text x="20" y="23" textAnchor="middle" className="seal__en" fill="var(--bg)">
            seal
          </text>
          <text x="20" y="32" textAnchor="middle" className="seal__ur seal__ur--sm" fill="var(--bg)" direction="rtl">
            مہر
          </text>
        </svg>
      </span>
    </span>
  );
}
