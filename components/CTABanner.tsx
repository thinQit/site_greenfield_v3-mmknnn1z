"use client";

import { Button } from '@/components/ui/button';

interface CTABannerProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function CTABanner({
  headline = 'Ready to unlock your child’s potential?',
  description = 'Join live classes, personalized coaching, and a supportive learning community.',
  ctaLabel = 'Start Free Trial',
  ctaHref = '#',
  secondaryCtaLabel = 'Book a Demo',
  secondaryCtaHref = '#',
}: Partial<CTABannerProps>) {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: '#3A56C5' }}>
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">{headline}</h2>
        {description && <p className="mt-4 text-lg text-primary-foreground/80">{description}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="secondary" className="rounded-xl px-8 font-semibold" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button size="lg" variant="outline" className="rounded-xl border-primary-foreground px-8 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
