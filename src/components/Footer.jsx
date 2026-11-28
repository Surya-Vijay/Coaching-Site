import { Link } from 'react-router-dom';
import { SITE } from '../data/content.js';
import { asset } from '../utils/asset.js';

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="fcol c1">
          <div className="links">
            <Link to="/about">About</Link>
            <Link to="/facilities">Academics</Link>
            <Link to="/admission">Admissions</Link>
          </div>
          <div className="bottom">{SITE.address}<br />{SITE.email}</div>
        </div>
        <div className="fcol c2">
          <img className="logo" src={asset('images/logo.svg')} alt={SITE.name} />
          <div className="bottom" />
        </div>
        <div className="fcol c3">
          <div className="bottom">&copy; {new Date().getFullYear()} {SITE.name}. All Rights Reserved.<br />Maintained by the Northfield Web Team<br /><Link to="/privacy">Privacy Policy</Link></div>
        </div>
      </footer>
      <div className="yellow-end" />
    </>
  );
}



