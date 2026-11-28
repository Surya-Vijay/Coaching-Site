import { Link } from 'react-router-dom';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import { ALL_ROUND, BLOGS, FACILITIES, NEWS, SITE } from '../../data/content.js';
import { asset } from '../../utils/asset.js';
import MapEmbed from '../MapEmbed.jsx';

const SOCIALS = [
  ['facebook', 'fb', 'Facebook', 'fa-brands fa-facebook-f'], ['youtube', 'yt', 'YouTube', 'fa-brands fa-youtube'],
  ['instagram', 'ig', 'Instagram', 'fa-brands fa-instagram'], ['twitter', 'tw', 'Twitter', 'fa-brands fa-twitter'],
].map(([key, cls, label, icon]) => ({ key, cls, label, icon, url: SITE.social[key] })).filter((s) => s.url);

export function CtaRow() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="cta-row">
      <div className="cta l">
        <h2>Admission <em>now!</em></h2>
        <p>Rolling admissions means you can apply today.</p>
        <button type="button" className="btn" onClick={openEnquiry}>Start Now</button>
      </div>
      <div className="cta r">
        <h2><em>Success</em> Snapshot.</h2>
        <p>Northfield has a remarkable award-winning track record.</p>
        <Link className="btn" to="/gallery">Read More</Link>
      </div>
    </section>
  );
}

export function Welcome() {
  return (
    <section className="welcome">
      <div className="card">
        <h1>Welcome To Northfield</h1>
        <hr />
        <p>Northfield Academy was established in 2008 with the aim of providing high-quality coaching to students from Grade 6 to Grade 12.</p>
        <p>Since the very first batch, our students have worked with unflagging zeal to reach their goals. In a short span of time the academy has carved out a niche for itself and is today counted among the leading coaching institutes in the city.</p>
        <p>The academy spreads across nearly 3 acres in the heart of the city, with smart classrooms, science labs, an auditorium, a vast library, computer labs, a doubt-clearing desk and a quiet study hall.</p>
      </div>
    </section>
  );
}

export function AllRound() {
  return (
    <section className="allround">
      <h2>ALL ROUND EDUCATION</h2>
      <div className="cards">
        {ALL_ROUND.map((c) => (
          <div className="c" key={c.title}>
            <i className={`fa-solid ${c.icon}`} />
            <h5>{c.title}</h5>
            <p>{c.text}</p>
            <Link className="more" to={c.to}>Read more</Link>
          </div>
        ))}
      </div>
      <div className="track" />
      <div className="spacer" />
    </section>
  );
}

export function NewProgram() {
  return (
    <section className="newprog">
      <div className="card">
        <h2>Our New Program "Northfield Ascend"</h2>
        <p>After completing 15 years of success and excellence in coaching, Northfield Academy is delighted to launch "Ascend". It is a premier two-year program built on global standards of teaching, with small batches, weekly tests and personal mentoring, delivered in a campus equipped with all modern amenities in the heart of the city.</p>
        <Link className="btn" to="/admission">Learn More</Link>
      </div>
    </section>
  );
}

export function Updates() {
  return (
    <section className="updates">
      <h2>Latest Updates</h2>
      <div className="news">
        {NEWS.map((n) => (
          <div className="n" key={n.title}>
            <div className="img"><img src={n.image} alt={n.alt} loading="lazy" /></div>
            <h3>{n.title}</h3>
            <p>{n.text} <Link to="/gallery">Read more</Link></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <>
      <section className="insights">
        <div className="orange" /><div className="dark" />
        <div className="quote"><span className="q">&ldquo;</span><span className="a">Northfield</span><span className="b">Blogs</span></div>
        {BLOGS.map((b, i) => (
          <div className={`bcard ${i === 0 ? 'one' : 'two'}`} key={b.title}>
            <img src={b.image} alt="" loading="lazy" />
            <div className="t">
              <h2>{b.title}</h2>
              <p>{b.text}... <Link to="/student-corner">Read more</Link></p>
            </div>
          </div>
        ))}
      </section>
      <hr className="grad-rule" />
    </>
  );
}

export function FacilitiesGrid() {
  return (
    <section className="facilities">
      <h2>Facilities</h2>
      <div className="fgrid">
        {FACILITIES.map((f) => (
          <div className="f" key={f.label}>
            <i className={`fa-solid ${f.icon}`} style={{ color: f.color }} />
            <span>{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StayConnected() {
  return (
    <section className="social">
      <h2>STAY CONNECTED</h2>
      <div className="phone p1"><div className="notch" />
        <div className="scr">
          <div className="bar"><img src={asset('images/logo.svg')} alt="" /><div>{SITE.name}<small>Follow our page</small></div></div>
          <div className="feed">
            <div className="post a">Scholarship Test 2026: Registrations Open</div>
            <div className="post b">Meet our new batch of toppers</div>
            <div className="post c">Free demo classes every Saturday</div>
          </div>
        </div>
      </div>
      <div className="phone p2"><div className="notch" />
        <div className="scr">
          <div className="bar"><img src={asset('images/logo.svg')} alt="" /><div>northfield.academy<small>Northfield City</small></div><span className="follow">View profile</span></div>
          <div className="feed">
            <div className="post c">Study smarter, not longer</div>
            <div className="foot">
              <span><i className="fa-regular fa-heart" /> &nbsp;<i className="fa-regular fa-comment" /> &nbsp;<i className="fa-regular fa-paper-plane" /></span>
              <i className="fa-regular fa-bookmark" />
            </div>
            <b>128 likes</b><br /><b>northfield.academy</b><br />
            Great marks begin with great habits. Join our next batch and learn the Northfield way.
          </div>
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section>
      <div className="loc-title"><h2>Location</h2></div>
      <div className="loc-body">
        <div className="map">
          {SITE.mapQuery ? <MapEmbed /> : (<svg viewBox="0 0 514 252" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of campus location">
            <rect width="514" height="252" fill="#f3f1f3" />
            <path d="M0 200 Q80 170 130 120 T230 0 L262 0 Q190 90 160 150 T40 252 L0 252Z" fill="#bfeacb" opacity=".9" />
            <path d="M110 0 Q120 90 80 160 T60 252" stroke="#9ed4f0" strokeWidth="7" fill="none" />
            <g stroke="#dcd8dc" strokeWidth="2.4" fill="none"><path d="M0 70 H514" /><path d="M0 130 H514" /><path d="M0 190 H514" /><path d="M200 0 V252" /><path d="M290 0 V252" /><path d="M380 0 V252" /><path d="M460 0 V252" /></g>
            <path d="M0 40 Q250 110 514 30" stroke="#fff" strokeWidth="9" fill="none" />
            <path d="M0 40 Q250 110 514 30" stroke="#e5e0e5" strokeWidth="1.5" fill="none" />
            <rect x="420" y="150" width="94" height="102" fill="#c9efd3" />
            <circle cx="328" cy="98" r="15" fill="#d93025" /><circle cx="328" cy="98" r="6" fill="#fff" />
            <text x="300" y="132" fontFamily="Arial,sans-serif" fontSize="13" fill="#444">Northfield Academy</text>
            <text x="215" y="30" fontFamily="Arial,sans-serif" fontSize="11" fill="#777">RIDGEWAY AVE</text>
            <text x="425" y="205" fontFamily="Arial,sans-serif" fontSize="12" fill="#3a8b52">Maple Park</text>
          </svg>)}
          {SITE.mapUrl && <a className="open" href={SITE.mapUrl} target="_blank" rel="noreferrer">Open in Maps <i className="fa-solid fa-arrow-up-right-from-square" /></a>}
        </div>
        <div className="contact">
          <h2>{SITE.name}</h2>
          <p>Address:- {SITE.address}</p>
          <p>Contact No:- {SITE.phones.map((p, i) => <span key={p}>{i > 0 && ', '}<a href={`tel:${p.replace(/[^+\d]/g, '')}`}>{p}</a></span>)}</p>
          <p>Website:- <Link to="/">{SITE.website}</Link></p>
          <p>Email:- <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          {SOCIALS.length > 0 && (
            <>
              <h3>Follow Us On Social Media</h3>
              <div className="socials">
                {SOCIALS.map((s) => <a key={s.key} className={s.cls} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}><i className={s.icon} /></a>)}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}




