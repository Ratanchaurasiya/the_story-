import { assetVersion, GSC_VERIFY, GTM_ID } from '../lib/site';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0c4a2e',
};

export default function RootLayout({ children }) {
  const gtmScript = GTM_ID
    ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`
    : '';

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {GSC_VERIFY ? <meta name="google-site-verification" content={GSC_VERIFY} /> : null}
        {gtmScript ? <script dangerouslySetInnerHTML={{ __html: gtmScript }} /> : null}
        <link rel="icon" type="image/png" sizes="48x48" href="assets/icons/favicon.png" />
        <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png" />
        <link rel="manifest" href="site.webmanifest" />
        <link rel="preload" href="assets/fonts/jost.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={`css/style.min.css?v=${assetVersion}`} />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        {children}
        <script src={`js/main.min.js?v=${assetVersion}`} defer />
      </body>
    </html>
  );
}
