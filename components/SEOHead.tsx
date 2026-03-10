"use client";

import type { Metadata } from 'next'

interface SEOHeadProps {
  title?: string
  description?: string
  url?: string
  image?: string
}

export default function SEOHead({
  title = 'Greenfield Academy | Inspiring K–12 Education',
  description = 'Explore admissions, academic programs, faculty profiles, events, and parent resources at Greenfield Academy.',
  url = 'https://www.greenfieldacademy.edu',
  image = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1771576864/site-images/corporate/1367269.jpg',
}: Partial<SEOHeadProps>): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, width: 1600, height: 900, alt: 'Greenfield Academy' }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
