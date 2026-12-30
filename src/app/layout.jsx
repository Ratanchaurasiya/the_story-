import '../styles/global.css';
import ClientShell from '../components/providers/client-shell';
import { SITE_CONFIG } from '../config/site.config';
import { buildPageMetadata } from '../config/routes.config';

const baseMeta = buildPageMetadata('/');

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  ...baseMeta,
  keywords: [
    'The Stories Naranpura',
    'Urban Edge Buildcon',
    'Nirvanaa Corp',
    'Monarch',
    'Advaitya Group',
    '3 BHK Palatial Living Naranpura',
    '4 BHK Duplex Penthouse Ahmedabad',
    'Veer Savarkar Sports Complex',
    'RAA17503',
  ],
  authors: [{ name: 'Urban Edge Buildcon' }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport = {
  themeColor: '#11100f',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ApartmentComplex',
  name: 'THE STORIES',
  description:
    'THE STORIES by Urban Edge Buildcon in Naranpura, Ahmedabad — 26 exclusive residences featuring 3 BHK Palatial Living and 4 BHK Duplex Penthouses, only 2 units per floor, personal lift with personal foyer, lifetime free electricity, Indoor Game & Gym. Gujarat RERA: RAA17503.',
  image: `${SITE_CONFIG.siteUrl}/images/stories/elevation-dusk.webp`,
  telephone: '9898554542',
  numberOfAccommodationUnits: 26,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar Sports Complex, Naranpura',
    addressLocality: 'Ahmedabad',
    postalCode: '380063',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </head>
      <body className="bg-canvas text-fg font-sans antialiased min-h-screen">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
