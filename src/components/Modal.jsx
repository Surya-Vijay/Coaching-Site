import { useEffect, useRef } from 'react';

// Accessible popup: closes on Esc / outside click, locks page scroll, returns focus when closed.
export default function Modal({ onClose, label, className = '', children }) {
  const box = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const scrollLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    (box.current.querySelector('[data-autofocus]') || box.current.querySelector('.x'))?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = scrollLock;
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="overlay show" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true" aria-label={label} ref={box}>
        <button className="x" type="button" aria-label="Close" onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>
  );
}
