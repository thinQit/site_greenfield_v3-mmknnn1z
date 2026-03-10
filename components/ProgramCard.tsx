"use client";

import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProgramCardProps {
  title?: string
  description?: string
  highlights?: string[]
  courses?: string[]
  href?: string
  featured?: boolean
  className?: string
}

export default function ProgramCard({
  title = 'STEM Excellence Program',
  description = 'Hands-on science, coding, and engineering pathways that build future-ready skills.',
  highlights = ['Project-based learning', 'Dedicated labs', 'Mentor support'],
  courses = ['Robotics I', 'AP Computer Science', 'Environmental Science'],
  href = '#',
  featured = false,
  className = '',
}: Partial<ProgramCardProps>) {
  return (
    <Card className={cn('rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md', featured && 'border-[#3A56C5]', className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        {featured ? <Badge className="bg-[#3A56C5]">Featured</Badge> : null}
      </div>

      <div className="space-y-3">
        <p className="text-sm font-bold text-slate-800">Program Highlights</p>
        <ul className="space-y-2 text-sm text-slate-600">
          {highlights.map((h) => (
            <li key={h} className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-[#3A56C5]" />{h}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <p className="text-sm font-bold text-slate-800">Featured Courses</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {courses.map((course) => (
            <Badge key={course} variant="secondary" className="rounded-full">{course}</Badge>
          ))}
        </div>
      </div>

      <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3A56C5]">
        View Program <ArrowRight className="h-4 w-4" />
      </Link>
    </Card>
  )
}
