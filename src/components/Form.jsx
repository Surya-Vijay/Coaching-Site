import { useState } from 'react';
import { Link } from 'react-router-dom';
import { VALIDATORS } from '../utils/validate.js';

// Renders any form from FORMS (data/content.js) and posts it to /api/enquiry.
export default function Form({ def, autoFocus = false }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({}); // { phone: 'Enter a valid ...' }

  const problem = (f, value) => (f.validate && value.trim() ? VALIDATORS[f.validate](value.trim()) : '');
  const setProblem = (name, text) => setFieldErrors((prev) => (prev[name] === text ? prev : { ...prev, [name]: text }));

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    // stop here if any field is invalid, and point at the first one
    const found = {};
    def.fields.forEach((f) => { const p = problem(f, String(values[f.name] ?? '')); if (p) found[f.name] = p; });
    setFieldErrors(found);
    const firstBad = def.fields.find((f) => found[f.name]);
    if (firstBad) { form.elements[firstBad.name]?.focus(); return; }

    setStatus('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: def.kind, ...values }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        setFieldErrors({});
        setStatus('sent');
      } else {
        setMessage(data.error || '');
        setStatus('error');
      }
    } catch {
      setMessage('');
      setStatus('error');
    }
  }

  const field = (f, index) => {
    const error = fieldErrors[f.name];
    const common = {
      name: f.name, required: f.required, placeholder: f.placeholder,
      'data-autofocus': autoFocus && index === 0 ? '' : undefined,
      'aria-invalid': error ? 'true' : undefined,
      'aria-describedby': error ? `${f.name}-error` : undefined,
    };
    return (
      <label key={f.name}>
        {f.label}
        {f.type === 'select' ? (
          <select name={f.name}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
        ) : f.type === 'textarea' ? (
          <textarea {...common} />
        ) : (
          <input
            type={f.type} min={f.min} max={f.max} maxLength={f.maxLength} inputMode={f.inputMode} autoComplete={f.autoComplete} {...common}
            onBlur={f.validate ? (e) => setProblem(f.name, problem(f, e.target.value)) : undefined}
            onChange={f.validate ? (e) => { if (fieldErrors[f.name]) setProblem(f.name, problem(f, e.target.value)); } : undefined}
          />
        )}
        {error && <span className="field-error" id={`${f.name}-error`} role="alert">{error}</span>}
      </label>
    );
  };

  return (
    <form className="form" noValidate={false} onSubmit={submit} onChange={() => (status === 'sent' || status === 'error') && setStatus('idle')}>
      {/* hidden trap for spam bots: real visitors never see or fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
      {def.fields.map(field)}
      <button className="btn send-btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : def.submit}
      </button>
      <p className="form-note">We only use your details to reply to you. See our <Link to="/privacy">Privacy Policy</Link>.</p>
      {status === 'sent' && <div className="ok" role="status">{def.success}</div>}
      {status === 'error' && <div className="err" role="alert">{message || 'Sorry, we could not send this. Please try again in a moment.'}</div>}
    </form>
  );
}

