// Indian mobile number: 10 digits starting with 6-9, optionally written with +91 / 91 / 0 in front.
// Keep this rule in sync with CHECKS.phone in server/enquiry.js (the server re-checks everything).
export const PHONE_MESSAGE = 'Enter a valid 10-digit mobile number (it starts with 6, 7, 8 or 9).';

export const phoneError = (value) =>
  (/^(?:\+91|91|0)?[6-9]\d{9}$/.test(value.replace(/[\s\-()]/g, '')) ? '' : PHONE_MESSAGE);

// field.validate in data/content.js picks one of these
export const VALIDATORS = { phone: phoneError };
