import type { Metadata } from 'next'
import ContactPage from '@/components/contact-page'

export const metadata: Metadata = {
  title: 'Contact a Houston Personal Injury Lawyer | Free Case Review | Calloway Injury Law',
  description: 'Injured in Houston? Get a free case review from attorney Ethan Calloway. Response within 24 hours. No fee unless we win.',
  openGraph: {
    title: 'Contact a Houston Personal Injury Lawyer | Free Case Review | Calloway Injury Law',
    description: 'Injured in Houston? Get a free case review from attorney Ethan Calloway. Response within 24 hours. No fee unless we win.',
    type: 'website',
    locale: 'en_US',
  },
}

const legalService = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Calloway Injury Law',
  telephone: '+1-713-555-0142',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1200 Main Street, Suite 400',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    postalCode: '77002',
    addressCountry: 'US',
  },
  openingHours: 'Mo-Fr 08:00-18:00',
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 29.7604,
    longitude: -95.3698,
  },
}

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalService).replace(/</g, '\\u003c') }} />
    <ContactPage />
  </>
}
