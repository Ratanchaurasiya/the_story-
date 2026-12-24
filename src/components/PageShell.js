import { footerHtml, headerInnerHtml, schemaJson } from '../lib/site';

export default function PageShell({ page, title, desc, body, schema = null, sd = true }) {
  const fixedBody = body.replaceAll('href="index.html"', 'href="./"');
  const hdr = headerInnerHtml(page);
  const ftr = footerHtml();
  const ld = sd ? schemaJson(page, title, desc, schema) : '';

  return (
    <>
      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} /> : null}
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header" id="top" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: hdr }} />
      <main id="main" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: fixedBody }} />
      <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: ftr }} />
    </>
  );
}
