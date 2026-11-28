import { useEffect, useState } from 'react';
import { SLIDES } from '../data/content.js';

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;
  const go = (n) => setIndex((n + count) % count);

  // load the other slides in the background so changing slides never flashes
  useEffect(() => { SLIDES.forEach((s) => { new Image().src = s.image; }); }, []);

  // restart the 5s timer after every change (also after a manual click)
  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearTimeout(t);
  }, [index, paused, count]);

  return (
    <section className="hero" aria-label="Highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {SLIDES.map((s, i) => (
        <div key={s.big} className={`slide${i === index ? ' active' : ''}`} style={{ backgroundImage: `url(${s.image})` }} aria-hidden={i !== index}>
          <div className="caption"><span className="big">{s.big}</span><span className="small">{s.small}</span></div>
        </div>
      ))}
      <button className="arrow prev" type="button" aria-label="Previous slide" onClick={() => go(index - 1)}><i className="fa-solid fa-chevron-left" /></button>
      <button className="arrow next" type="button" aria-label="Next slide" onClick={() => go(index + 1)}><i className="fa-solid fa-chevron-right" /></button>
      <div className="dots">
        {SLIDES.map((s, i) => <button key={s.big} type="button" className={i === index ? 'on' : undefined} aria-label={`Slide ${i + 1}`} onClick={() => go(i)} />)}
      </div>
    </section>
  );
}
