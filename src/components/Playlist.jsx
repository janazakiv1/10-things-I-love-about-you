import { useState, useEffect, useRef } from 'react';
import { placeholder } from '../utils';

/* Fallback for placeholder SVGs: if the browser won't let us read the pixels,
   take the first real color written inside the image source itself. */
function colorFromSrc(src) {
  if (!src || !src.startsWith('data:')) return null;
  try {
    const text = decodeURIComponent(src);
    const hexes = text.match(/#[0-9a-fA-F]{6}\b/g) || [];
    return hexes.find((h) => !/^#(f[0-9a-f]){3}$/i.test(h) && !/^#0{6}$/.test(h)) || null;
  } catch {
    return null;
  }
}

/* Picks the color that "belongs" to the cover: the one covering the biggest area,
   with a boost for real colors over grays, and ignoring white
   (so the CD never disappears into the page background). */
function dominantColor(src) {
  return new Promise((resolve) => {
    const fallback = () => resolve(colorFromSrc(src));
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, size, size);
        const d = ctx.getImageData(0, 0, size, size).data;

        // 4 levels per channel = 64 color groups
        const bins = new Map();
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 200) continue;
          const R = d[i], G = d[i + 1], B = d[i + 2];
          if (Math.min(R, G, B) > 215) continue;           // skip white / paper
          const key = ((R >> 6) << 4) | ((G >> 6) << 2) | (B >> 6);
          const bin = bins.get(key) || { r: 0, g: 0, b: 0, n: 0 };
          bin.r += R; bin.g += G; bin.b += B; bin.n += 1;
          bins.set(key, bin);
        }

        let best = null, bestScore = 0;
        for (const bin of bins.values()) {
          const r = bin.r / bin.n, g = bin.g / bin.n, b = bin.b / bin.n;
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);
          const score = bin.n * (1 + chroma / 40);          // area first, colorful preferred
          if (score > bestScore) { bestScore = score; best = [r, g, b]; }
        }
        if (!best) return fallback();

        let [r, g, b] = best;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum > 190) { const k = 190 / lum; r *= k; g *= k; b *= k; }  // keep it visible on the cream page
        resolve(`rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`);
      } catch {
        fallback();
      }
    };
    img.onerror = fallback;
    img.src = src;
  });
}

/* Puts the song color on the whole card (CD, number badge, buttons)
   and picks a readable text color for things drawn on top of it. */
function paint(el, color) {
  el.style.setProperty('--disc', color);
  let r, g, b;
  if (color.startsWith('#')) {
    const h = color.slice(1);
    const f = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
    r = parseInt(f.slice(0, 2), 16); g = parseInt(f.slice(2, 4), 16); b = parseInt(f.slice(4, 6), 16);
  } else {
    [r, g, b] = (color.match(/\d+/g) || []).map(Number);
  }
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  el.style.setProperty('--disc-ink', lum > 150 ? '#2b1c15' : '#FFF9F5');
}

function Song({ song, index }) {
  const [playing, setPlaying] = useState(false);
  const cardRef = useRef(null);

  // manual color from data.js wins; otherwise pick it from the cover.
  // The color is set straight on the element, so React doesn't re-render the card.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (song.color) { paint(el, song.color); return; }
    // same image the card displays: your cover, or the placeholder if art is empty
    const src = song.art || placeholder(index, 600, 600);
    let cancelled = false;
    dominantColor(src).then((c) => {
      if (cancelled) return;
      if (c) paint(el, c);
      else console.warn('Could not read cover color for:', song.title, src);
    });
    return () => { cancelled = true; };
  }, [song.art, song.color, index]);

  return (
    <div className="song reveal" ref={cardRef}>
      <span className="no">{String(index + 1).padStart(2, '0')}</span>
      <div className="sleeve">
        <div className="disc" aria-hidden="true" />
        <img src={song.art || placeholder(index, 600, 600)} alt={`Album art for ${song.title}`} loading="lazy" decoding="async" />
      </div>
      <h3>{song.title}</h3>
      <p className="artist">{song.artist}</p>
      <p className="why">{song.why}</p>
      <div className="links">
        <a className="btn" href={song.spotify} target="_blank" rel="noopener noreferrer">Open in Spotify</a>
        {song.embed && !playing && <button className="btn ghost" type="button" onClick={() => setPlaying(true)}>Play here</button>}
      </div>
      {playing && <iframe src={`https://open.spotify.com/embed/track/${song.embed}`} title="Spotify player" loading="lazy" allow="encrypted-media" />}
    </div>
  );
}

export default function Playlist({ title, songs }) {
  return (
    <section id="music">
      <div className="wrap">
        <p className="eyebrow reveal">Side A</p>
        <h2 className="reveal" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="songs">{songs.map((s, i) => <Song key={i} song={s} index={i} />)}</div>
      </div>
    </section>
  );
}