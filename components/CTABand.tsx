"use client";

import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface EventCard {
  title: string
  date: string
}

interface CTABandProps {
  title?: string
  subtitle?: string
  primaryText?: string
  primaryHref?: string
  secondaryText?: string
  secondaryHref?: string
  events?: EventCard[]
  className?: string
}

export default function CTABand({
  title = 'Ready to join Greenfield Academy?',
  subtitle = 'Schedule a campus tour or start your admissions application today.',
  primaryText = 'Apply Now',
  primaryHref = '#admissions',
  secondaryText = 'Book a Tour',
  secondaryHref = '#contact',
  events = [{ title: 'Open House', date: 'March 24, 10:00 AM' }, { title: 'STEM Showcase', date: 'April 12, 6:00 PM' }],
  className = '',
}: Partial<CTABandProps>) {
  return (
    <section className={cn('rounded-3xl bg-[#1f2d5c] p-8 text-white md:p-10', className)}>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <p className="inline-block rounded-full bg-[#FFC857] px-4 py-1 text-sm font-extrabold text-slate-900">Enrollment</p>
          <h3 className="text-3xl font-extrabold">{title}</h3>
          <p className="text-white/85">{subtitle}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild className="rounded-xl bg-[#FFC857] font-bold text-slate-900 hover:bg-[#f3be47]">
              <Link href={primaryHref}>{primaryText}</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl border-white text-white hover:bg-white/10">
              <Link href={secondaryHref}>{secondaryText}</Link>
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {events.map((event) => (
            <Card key={event.title} className="rounded-xl border-white/20 bg-white/10 p-4 text-white">
              <p className="font-bold">{event.title}</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/85"><CalendarDays className="h-4 w-4" />{event.date}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
