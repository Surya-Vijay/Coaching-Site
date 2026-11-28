import { useLocation } from 'react-router-dom';
import { useEnquiry } from '../context/EnquiryContext.jsx';

export default function FloatingEnquiry() {
  const { openEnquiry } = useEnquiry();
  const { pathname } = useLocation();
  // the Admission page already shows the enquiry form, so the floating button would only be in the way
  if (pathname.replace(/\/$/, '').endsWith('/admission')) return null;
  return (
    <button type="button" className="enq-float" onClick={openEnquiry} aria-label="Enquire now" title="Enquire now">
      <i className="fa-solid fa-comment-dots" />
    </button>
  );
}
