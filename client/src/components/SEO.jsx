import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({
  title = 'Gesundheit — Affordable High School Photography Curriculums',
  description = 'Empower high school photo students with nostalgic, structured 35mm darkroom guides, digital storytelling projects, and lesson plans at unbeatable prices.',
  canonicalUrl = 'https://gesundheit-photo.vercel.app',
  ogImage = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
  jsonLd = null
}) {
  const defaultOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    'name': 'Gesundheit Photography Curriculums',
    'url': canonicalUrl,
    'logo': 'https://gesundheit-photo.vercel.app/logo.png',
    'description': description,
    'sameAs': [
      'https://instagram.com/gesundheitphoto',
      'https://facebook.com/gesundheitcurriculums'
    ],
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'USD',
      'price': '49.00',
      'availability': 'https://schema.org/InStock'
    }
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* OpenGraph Tags */}
      <meta property="og:site_name" content="Gesundheit Curriculums" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd || defaultOrgSchema)}
      </script>
    </Helmet>
  );
}
