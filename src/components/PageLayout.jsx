import usePageTitle from '../hooks/usePageTitle.js';

// Banner + white content area shared by every inner page.
export default function PageLayout({ title, subtitle, children }) {
  usePageTitle(title);
  return (
    <>
      <section className="page-banner"><h1>{title}</h1><p>{subtitle}</p></section>
      <section className="page"><div className="wrap">{children}</div></section>
    </>
  );
}
