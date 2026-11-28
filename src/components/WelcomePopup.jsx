import { useEffect, useState } from 'react';
import Modal from './Modal.jsx';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import { SITE } from '../data/content.js';

const KEY = 'nfPopupSeen';
const seen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };

// Shows once per browser session, shortly after the home page opens.
export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    if (seen()) return undefined;
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked: popup may show again */ }
  };

  if (!open) return null;
  return (
    <Modal onClose={close} label="Admissions open">
      <div className="banner">
        <small>Admissions open 2026-27</small>
        <h3>{SITE.name}</h3>
        <p>Toppers in Board &amp; Olympiad Exams</p>
        <div className="stats">
          <div><b>98%</b><span>Distinction rate</span></div>
          <div><b>240+</b><span>Olympiad medals</span></div>
          <div><b>15</b><span>Years of results</span></div>
        </div>
        <button type="button" className="btn" onClick={() => { close(); openEnquiry(); }}>Enquire Now</button>
      </div>
    </Modal>
  );
}
