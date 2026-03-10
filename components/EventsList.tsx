"use client";

import Link from 'next/link'
import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface EventItem {
  category: string
  title: string
  date: string
  time: string
  location: string
  description: string
  href: string
}

interface EventsListProps {
  events?: EventItem[]
  className?: string
}

export default function EventsList({
  events = [
    { category: 'Admissions', title: 'Spring Open House', date: 'March 24, 2026', time: '10:00 AM', location: 'Main Campus Hall', description: 'Meet faculty, tour classrooms, and learn about our admissions process.', href: '#' },
    { category: 'Academics', title: 'Curriculum Night', date: 'April 2, 2026', time: '6:30 PM', location: 'Auditorium', description: 'Overview of grade-level curriculum and student support pathways.', href: '#' },
    { category: 'Community', title: 'Family Arts Festival', date: 'April 18, 2026', time: '1:00 PM', location: 'Courtyard', description: 'Student performances, art exhibits, and family-friendly activities.', href: '#' },
  ],
  className = '',
}: Partial<EventsListProps>) {
  return (
    <div className={cn('space-y-4', className)}>
      {events.map((event) => (
        <Card key={event.title} className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className="bg-[#E8E0F0] text-[#3A56C5] hover:bg-[#E8E0F0]">{event.category}</Badge>
            <h3 className="text-lg font-extrabold text-slate-900">{event.title}</h3>
          </div>
          <div className="grid gap-2 text-sm text-slate-600 md:grid-cols-3">
            <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#3A56C5]" />{event.date}</p>
            <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#3A56C5]" />{event.time}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#3A56C5]" />{event.location}</p>
          </div>
          <p className="mt-3 text-sm text-slate-700">{event.description}</p>
          <Link href={event.href} className="mt-3 inline-block text-sm font-bold text-[#3A56C5]">View Details</Link>
        </Card>
      ))}
    </div>
  )
}
