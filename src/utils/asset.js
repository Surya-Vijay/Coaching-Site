// Turns "images/logo.svg" into the right URL even when the site is served under a sub-path
// such as /northfield-academy/ (Vite's BASE_URL).
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '');
