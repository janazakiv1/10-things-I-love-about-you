export default function Details({ title, dates, jokes }) {
  return (
    <section id="memories">
      <div className="wrap">
        <p className="eyebrow reveal">The small print</p>
        <h2 className="reveal" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="cols">
          <div className="reveal">
            <p className="tag">Dates worth keeping</p>
            <ol className="dates">
              {dates.map((d, i) => <li key={i}><time>{d.date}</time><h3>{d.title}</h3><p>{d.text}</p></li>)}
            </ol>
          </div>
          <div className="reveal">
            <p className="tag">Inside jokes</p>
            <div className="jokes">
              {jokes.map((j, i) => <div className="joke" key={i}><b>{j.phrase}</b><span>{j.meaning}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
