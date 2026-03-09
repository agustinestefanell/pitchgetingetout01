import { useEffect, useState } from "react";

function AssetImage({ src, alt = "" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src) return null;

  if (failed) {
    return (
      <div className="asset-fallback" role="status" aria-live="polite">
        Missing asset: {src}
      </div>
    );
  }

  return (
    <img
      src={`/assets/slides/${src}`}
      alt={alt}
      className="slide-img"
      onError={() => setFailed(true)}
    />
  );
}

function SlideLabel({ label }) {
  return <div className="slide-label">{label}</div>;
}

function SlideFooter({ text }) {
  return text ? <div className="slide-footer">{text}</div> : null;
}

function Cover({ s }) {
  return (
    <div className="slide slide-cover">
      <div className="cover-content">
        <AssetImage src={s.image} alt="AISync" />
        <p className="cover-tagline">{s.tagline}</p>
      </div>
    </div>
  );
}

function Problem({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <div className="problem-body">
        <div className="problem-left">
          {s.bodyLeft.map((block, i) => (
            <div key={i} className="problem-block">
              <p className="block-heading">{block.heading}</p>
              <ul>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="problem-right">
          <AssetImage src={s.image} alt="Conversations vs Process" />
          <div className="problem-labels">
            <span>{s.imageAltLeft}</span>
            <span>{s.imageAltRight}</span>
          </div>
        </div>
      </div>
      <SlideFooter text={s.footer} />
    </div>
  );
}

function ProblemData({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <div className="problem-data-blocks">
        {s.blocks.map((b, i) => (
          <div key={i} className="data-block">
            <div className="data-tag">{b.tag}</div>
            <AssetImage src={b.image} alt={b.tag} />
            <p>{b.text}</p>
            {b.detail && <p className="data-detail">{b.detail}</p>}
          </div>
        ))}
      </div>
      <SlideFooter text={s.footer} />
    </div>
  );
}

function Refs({ s }) {
  return (
    <div className="slide slide-refs">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <div className="refs-list">
        {s.refs.map((ref, i) => (
          <p key={i} className="ref-item">
            {ref}
          </p>
        ))}
      </div>
    </div>
  );
}

function Solution({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <div className="solution-body">
        <div className="solution-left">
          <p className="section-label">AISync is:</p>
          <ul>
            {s.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
        <div className="solution-right">
          <AssetImage src={s.image} alt="AISync team illustration" />
          {s.caption && <p className="img-caption">{s.caption}</p>}
        </div>
      </div>
      <SlideFooter text={s.footer} />
    </div>
  );
}

function SolutionElasticity({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <h2 className="slide-subtitle">{s.subtitle}</h2>
      <div className="elasticity-body">
        <div className="elasticity-left">
          {s.bodyText.map((t, i) => (
            <p key={i} className={i === 0 ? "block-heading" : ""}>
              {t}
            </p>
          ))}
          <ul>
            {s.bodyBullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {s.closing.map((t, i) => (
            <p key={i} className={i === 1 ? "block-heading" : ""}>
              {t}
            </p>
          ))}
        </div>
        <div className="elasticity-right">
          <div className="before-after">
            <div className="ba-col">
              <p className="ba-label">Before</p>
              <AssetImage src={s.imageBefore} alt="Before" />
            </div>
            <div className="ba-arrow">&rarr;</div>
            <div className="ba-col">
              <p className="ba-label">After</p>
              <AssetImage src={s.imageAfter} alt="After" />
            </div>
          </div>
        </div>
      </div>
      <SlideFooter text={s.footer} />
    </div>
  );
}

function Competitive({ s }) {
  return (
    <div className="slide slide-competitive">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <div className="comp-table-wrap">
        <table className="comp-table">
          <thead>
            <tr>
              {s.columns.map((col, i) => (
                <th key={i}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((row, i) => (
              <tr key={i} className={row.highlight ? "comp-highlight" : ""}>
                <td>{row.name}</td>
                {row.scores.map((score, j) => (
                  <td key={j} className="score-cell">
                    {score}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="comp-legend">
        {s.legend.map((l, i) => (
          <span key={i}>
            <strong>{l.symbol}</strong> {l.label}
          </span>
        ))}
      </div>
      <SlideFooter text={s.footer} />
    </div>
  );
}

function PlatformValue({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <div className="two-col">
        <div>
          <p className="block-heading">{s.sectionTitle}</p>
          <ul>
            {s.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="block-heading">What AISync Changes</p>
          <ul>
            {s.whatChanged.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StrategicFit({ s }) {
  return (
    <div className="slide">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <div className="buyers-grid">
        {s.buyers.map((b, i) => (
          <div key={i} className="buyer-card">
            <h3 className="buyer-name">{b.name}</h3>
            <p className="buyer-label">Best fit:</p>
            <ul>
              {b.bestFit.map((f, j) => (
                <li key={j}>{f}</li>
              ))}
            </ul>
            <p className="buyer-note">{b.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Acquirable({ s }) {
  return (
    <div className="slide slide-center">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="slide-subtitle">{s.subtitle}</p>
      <p className="big-statement">{s.statement}</p>
      <ul className="centered-list">
        {s.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function Traction({ s }) {
  return (
    <div className="slide slide-center">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="big-statement">{s.statement}</p>
      <ul className="traction-list">
        {s.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function Closing({ s }) {
  return (
    <div className="slide slide-closing">
      <SlideLabel label={s.label} />
      <h1 className="slide-title">{s.title}</h1>
      <p className="closing-body">{s.body}</p>
      <p className="closing-statement">{s.closing}</p>
    </div>
  );
}

const TYPE_MAP = {
  cover: Cover,
  problem: Problem,
  "problem-data": ProblemData,
  refs: Refs,
  solution: Solution,
  "solution-elasticity": SolutionElasticity,
  competitive: Competitive,
  "platform-value": PlatformValue,
  "strategic-fit": StrategicFit,
  acquirable: Acquirable,
  traction: Traction,
  closing: Closing,
};

export default function Slide({ slide }) {
  const Component =
    TYPE_MAP[slide.type] || (() => <div className="slide">Unknown slide type: {slide.type}</div>);

  return <Component s={slide} />;
}
