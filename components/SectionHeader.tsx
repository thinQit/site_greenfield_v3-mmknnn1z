"use client";

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Action {
  label: string
  href: string
}

interface SectionHeaderProps {
  eyebrow?: string
  headline?: string
  subheadline?: string
  primaryAction?: Action
  secondaryAction?: Action
  centered?: boolean
  className?: string
}

export default function SectionHeader({
  eyebrow = 'Greenfield Academy',
  headline = 'Inspiring students to grow with confidence',
  subheadline = 'Our programs blend strong academics, creativity, and community to support every learner.',
  primaryAction = { label: '', href: '' },
  secondaryAction = { label: '', href: '' },
  centered = true,
  className = '',
}: Partial<SectionHeaderProps>) {
  return (
    <div className={cn('space-y-4', centered ? 'text-center' : 'text-left', className)}>
      <p className="text-sm font-extrabold uppercase tracking-wider text-[#3A56C5]">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">{headline}</h2>
      <p className={cn('text-slate-600', centered ? 'mx-auto max-w-2xl' : 'max-w-3xl')}>{subheadline}</p>
      {(primaryAction?.label || secondaryAction?.label) && (
        <div className={cn('flex flex-wrap gap-3 pt-2', centered ? 'justify-center' : 'justify-start')}>
          {primaryAction?.label ? (
            <Button asChild className="rounded-xl bg-[#3A56C5] font-semibold hover:bg-[#334cb1]">
              <Link href={primaryAction.href || '#'}>{primaryAction.label}</Link>
            </Button>
          ) : null}
          {secondaryAction?.label ? (
            <Button asChild variant="outline" className="rounded-xl border-[#3A56C5] text-[#3A56C5]">
              <Link href={secondaryAction.href || '#'}>{secondaryAction.label}</Link>
            </Button>
          ) : null}
        </div>
      )}
    </div>
  )
}
