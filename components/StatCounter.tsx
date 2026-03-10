'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatItem {
  label: string
  value: number
  suffix?: string
}

interface StatCounterProps {
  stats?: StatItem[]
  className?: string
}

export default function StatCounter({
  stats = [
    { label: 'Enrolled Students', value: 1280, suffix: '+' },
    { label: 'Expert Faculty', value: 95, suffix: '' },
    { label: 'AP & Honors Courses', value: 42, suffix: '' },
    { label: 'College Acceptance Rate', value: 98, suffix: '%' },
  ],
  className = '',
}: Partial<StatCounterProps>) {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0))

  useEffect(() => {
    const duration = 1200
    const interval = 30
    const steps = duration / interval
    let current = 0

    const timer = setInterval(() => {
      current += 1
      setCounts(stats.map((s) => Math.min(s.value, Math.round((s.value / steps) * current))))
      if (current >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [stats])

  return (
    <div className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-4', className)}>
      {stats.map((stat, i) => (
        <Card key={stat.label} className="rounded-2xl border bg-white p-6 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-[#3A56C5]">
            {new Intl.NumberFormat('en-US').format(counts[i] || 0)}
            {stat.suffix || ''}
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-600">{stat.label}</p>
        </Card>
      ))}
    </div>
  )
}
