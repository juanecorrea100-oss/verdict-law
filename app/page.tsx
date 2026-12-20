import type { Metadata } from 'next'
import LandingPage from '@/components/landing-page'

export const metadata: Metadata = {
  title: 'Houston Car Accident Lawyer | Calloway Injury Law',
  description: 'Injured in Houston? Get a free case review from Calloway Injury Law. No fee unless we win. Response within 24 hours.',
  openGraph: {
    title: 'Houston Car Accident Lawyer | Calloway Injury Law',
    description: 'Get a free case review. No fee unless we win.',
    type: 'website',
    locale: 'en_US',
  },
}

const legalService = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Calloway Injury Law',
  telephone: '(713) 555-0142',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  areaServed: 'Houston, Texas',
  serviceType: ['Car accidents', 'Truck accidents', 'Workplace injuries'],
}

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalService).replace(/</g, '\\u003c') }} />
    <LandingPage />
  </>
}
