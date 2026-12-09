export default function Hero({ meta, hero }) {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="meta"><span>{meta.left}</span><span>{meta.right}</span></div>
        <h1>
          <span className="small">{hero.pre}</span>things i <span className="love">LOVE</span>
          <span className="small">{hero.post}</span>
        </h1>
        <p className="intro">{hero.intro}</p>
        <div className="cta">
          <a className="btn" href="#gallery">{hero.button} ▶</a>
          <span className="hint">{hero.hint}</span>
        </div>
      </div>
    </header>
  );
}
