import { useRef, useState } from 'react';

export default function Reasons({ title, items }) {
  const [i, setI] = useState(0);
  const tabs = useRef([]);
  const n = items.length;
  const to = (k, focus) => { const j = (k + n) % n; setI(j); if (focus) tabs.current[j]?.focus(); };
  const r = items[i];

  return (
    <section className="reasons" id="reasons">
      <div className="wrap">
        <p className="eyebrow reveal">The main event</p>
        <h2 className="reveal" dangerouslySetInnerHTML={{ __html: title }} />
        <div
          className="picker" role="tablist" aria-label="Ten reasons"
          onKeyDown={e => { if (e.key === 'ArrowRight') to(i + 1, true); if (e.key === 'ArrowLeft') to(i - 1, true); }}
        >
          {items.map((_, k) => (
            <button key={k} ref={el => (tabs.current[k] = el)} role="tab" id={`t${k}`} aria-selected={k === i}
              aria-label={`Reason ${k + 1}`} tabIndex={k === i ? 0 : -1} onClick={() => to(k)}>{k + 1}</button>
          ))}
        </div>
        {/* key={i} remounts the card so the swap animation replays on every change */}
        <article className="card swap" key={i} role="tabpanel" aria-labelledby={`t${i}`} aria-live="polite">
          <div className="big" aria-hidden="true">{i + 1}</div>
          <p className="eyebrow">Reason {String(i + 1).padStart(2, '0')} of {n}</p>
          <h3>{r.title}</h3>
          <p>{r.text}</p>
        </article>
        <div className="step">
          <button className="btn" type="button" onClick={() => to(i - 1)}>&larr; previous</button>
          <button className="btn" type="button" onClick={() => to(i + 1)}>next &rarr;</button>
        </div>
      </div>
    </section>
  );
}
