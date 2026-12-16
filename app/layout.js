import { Cormorant_Garamond, Jost } from 'next/font/google';
import '@/app/globals.css';
import Navbar from '@/app/components/Navbar/Navbar';
import Footer from '@/app/components/Footer/Footer';
import Providers from '@/app/components/Providers';

// Fonts are downloaded at build time and served from our own domain:
// visitors' browsers never contact Google (required by the Datenschutzerklärung).
const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

export const viewport = {
  themeColor: '#1E1812',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://www.efystudios.de'),
  title: {
    default: 'EFY STUDIOS — Boutique Pilates in Lichterfelde West, Berlin',
    template: '%s | EFY STUDIOS Berlin',
  },
  description: 'Premium Pilates Studio in Berlin Lichterfelde West. Reformer, Barre, Mat Pilates in kleinen Gruppen. Persönliche Betreuung. Jetzt Probestunde buchen.',
  keywords: ['Pilates Berlin', 'Reformer Pilates', 'Boutique Pilates', 'Lichterfelde West', 'Barre Pilates', 'Mat Pilates', 'Prenatal Pilates', 'Pilates Studio Berlin'],
  authors: [{ name: 'EFY STUDIOS' }],
  appleWebApp: {
    capable: true,
    title: 'EFY STUDIOS',
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    title: 'EFY STUDIOS — Boutique Pilates in Lichterfelde West, Berlin',
    description: 'Premium Pilates Studio in Berlin Lichterfelde West. Reformer, Barre, Mat Pilates in kleinen Gruppen.',
    url: 'https://www.efystudios.de',
    siteName: 'EFY STUDIOS',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'EFY STUDIOS Berlin' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EFY STUDIOS — Boutique Pilates Berlin',
    description: 'Premium Pilates Studio in Lichterfelde West. Reformer, Barre, Mat.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SportsActivityLocation',
              name: 'EFY STUDIOS',
              description: 'Boutique Pilates Studio in Berlin Lichterfelde West',
              url: 'https://www.efystudios.de',
              email: 'kontakt@efystudios.de',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Curtiusstraße 9',
                postalCode: '12205',
                addressLocality: 'Berlin',
                addressRegion: 'Berlin',
                addressCountry: 'DE',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '52.4330',
                longitude: '13.3070',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '09:00',
                  closes: '20:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Sunday',
                  opens: '09:00',
                  closes: '17:00',
                },
              ],
              image: '/images/hero.png',
              priceRange: '€€',
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
