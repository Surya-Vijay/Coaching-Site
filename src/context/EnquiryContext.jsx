import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import EnquiryModal from '../components/EnquiryModal.jsx';

const EnquiryContext = createContext({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

// Any button anywhere can call openEnquiry() to show the enquiry form.
export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]); // e.g. after following the Privacy Policy link inside the form
  const openEnquiry = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openEnquiry }), [openEnquiry]);
  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {open && <EnquiryModal onClose={() => setOpen(false)} />}
    </EnquiryContext.Provider>
  );
}

