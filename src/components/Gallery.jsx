import { useRef, useState } from 'react';
import { placeholder } from '../utils';

export default function Gallery({ title, photos }) {
  const dialog = useRef(null);
  const [cur, setCur] = useState(0);
  const n = photos.length;
  const go = i => setCur((i + n) % n);
  const open = i => { setCur(i); dialog.current.showModal(); };
  const p = photos[cur];

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="wrap">
          <p className="eyebrow reveal">Archive</p>
          <h2 className="reveal" dangerouslySetInnerHTML={{ __html: title }} />
          <div className="grid">
            {photos.map((ph, i) => (
              <button key={i} className={`tile reveal ${ph.size || ''}`} onClick={() => open(i)} aria-label={`Open photo: ${ph.caption}`}>
                <img src={ph.src || placeholder(i, ph.size === 'wide' ? 1000 : 800, ph.size === 'wide' ? 750 : 1000)} alt={ph.caption} loading="lazy" decoding="async" />
                <span>{ph.caption} · {ph.date}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={e => e.target === dialog.current && dialog.current.close()}
        onKeyDown={e => { if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); }}
      >
        <figure>
          <img src={p.src || placeholder(cur, 1000, 1000)} alt={p.caption} />
          <figcaption><span>{p.caption}</span><span>{p.date}</span></figcaption>
        </figure>
        <div className="lb-bar">
          <button className="btn" type="button" onClick={() => go(cur - 1)}>&larr; prev</button>
          <button className="btn" type="button" onClick={() => dialog.current.close()}>close</button>
          <button className="btn" type="button" onClick={() => go(cur + 1)}>next &rarr;</button>
        </div>
      </dialog>
    </>
  );
}
