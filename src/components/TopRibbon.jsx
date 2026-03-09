// TopRibbon.jsx — Fixed top bar with DEMO→ link
// To change the link, edit DEMO_URL below.

const DEMO_URL = "https://aisyncdemov4.vercel.app/";

export default function TopRibbon() {
  return (
    <div className="ribbon">
      <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="ribbon-link">
        DEMO→
      </a>
    </div>
  );
}
