"use client";

import Link from 'next/link'
import { BookOpen, Calendar, ClipboardList, CreditCard, LucideIcon, ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface LinkItem {
  title: string
  description: string
  href: string
  icon: string
}

interface LinkCardsProps {
  links?: LinkItem[]
  className?: string
}

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Calendar,
  ClipboardList,
  CreditCard,
  ShieldCheck,
}

export default function LinkCards({
  links = [
    { title: 'Attendance', description: 'Report absences and view attendance history.', href: '#', icon: 'ClipboardList' },
    { title: 'Payments', description: 'Pay tuition, trips, and cafeteria balances.', href: '#', icon: 'CreditCard' },
    { title: 'Calendar', description: 'See events, breaks, and important dates.', href: '#', icon: 'Calendar' },
  ],
  className = '',
}: Partial<LinkCardsProps>) {
  return (
    <div className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-3', className)}>
      {links.map((item) => {
        const Icon = iconMap[item.icon] || BookOpen
        return (
          <Card key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
            <Icon className="h-6 w-6 text-[#3A56C5]" />
            <h3 className="mt-3 text-lg font-extrabold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{item.description}</p>
            <Link href={item.href} className="mt-3 inline-block text-sm font-bold text-[#3A56C5]">Open</Link>
          </Card>
        )
      })}
    </div>
  )
}
