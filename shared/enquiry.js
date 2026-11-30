export const KINDS = {
  enquiry: {
    title: 'New Admission Enquiry',
    fields: [['student', 'Student', 80, true], ['parent', 'Parent', 80], ['phone', 'Phone', 20, true, 'phone'], ['grade', 'Class', 20], ['message', 'Message', 500]],
  },
  contact: {
    title: 'New Contact Message',
    fields: [['name', 'Name', 80, true], ['email', 'Email', 120, true, 'email'], ['message', 'Message', 800, true]],
  },
  career: {
    title: 'New Job Application',
    fields: [['name', 'Name', 80, true], ['email', 'Email', 120, true, 'email'], ['position', 'Position', 60], ['message', 'Cover note', 800]],
  },
};

const CHECKS = {
  phone: (value) => {
    const match = value.replace(/[\s\-()]/g, '').match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
    return match ? '+91 ' + match[1] : null;
  },
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null),
};

const CHECK_MESSAGES = {
  phone: 'Please enter a valid 10-digit mobile number (it starts with 6, 7, 8 or 9).',
  email: 'Please enter a valid email address.',
};

const clean = (value, maxLength) =>
  String(value ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, maxLength);

export function prepareEnquiry(data) {
  const kindKey = data.kind || 'enquiry';
  const kind = Object.hasOwn(KINDS, kindKey) ? KINDS[kindKey] : null;
  if (!kind) return { ok: false, status: 400, body: { ok: false } };

  const values = {};
  for (const [key, , maxLength, required, check] of kind.fields) {
    let value = clean(data[key], maxLength);
    if (required && !value) {
      return { ok: false, status: 400, body: { ok: false, error: 'Please fill in all required fields.' } };
    }
    if (value && check) {
      const fixed = CHECKS[check](value);
      if (!fixed) return { ok: false, status: 400, body: { ok: false, error: CHECK_MESSAGES[check] } };
      value = fixed;
    }
    values[key] = value;
  }

  const lines = ['*' + kind.title + '*', ''];
  kind.fields.forEach(([key, label]) => values[key] && lines.push(label + ': ' + values[key]));
  return { ok: true, kindKey, kind, values, text: lines.join('\n') };
}
