import './Navbar.css';

/*
  Top navigation bar — brand name on the left, university
  crest on the right. The SVG is a simplified version of the
  actual UoL crest (the real one has too much detail at 28px).
*/
export default function Navbar({ subtitle }) {
  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-left">
        <h1 className="navbar-brand">OLLERT</h1>
        {subtitle && <span className="navbar-subtitle">{subtitle}</span>}
      </div>

      <div className="navbar-right">
        <div className="university-crest">
          <div className="crest-icon">
            {/* simplified pillared building — matches the uni logo silhouette */}
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L2 8v4h24V8L14 2z" fill="#fff" opacity="0.9" />
              <rect x="4"  y="13" width="3" height="10" rx="1" fill="#fff" opacity="0.8" />
              <rect x="9"  y="13" width="3" height="10" rx="1" fill="#fff" opacity="0.8" />
              <rect x="16" y="13" width="3" height="10" rx="1" fill="#fff" opacity="0.8" />
              <rect x="21" y="13" width="3" height="10" rx="1" fill="#fff" opacity="0.8" />
              <rect x="2"  y="24" width="24" height="2" rx="1" fill="#fff" opacity="0.9" />
            </svg>
          </div>
          <div className="crest-text">
            <span className="crest-uni">UNIVERSITY OF</span>
            <span className="crest-name">LIVERPOOL</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
