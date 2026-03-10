"use client";

import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ContactItem {
  department: string
  hours: string
  email: string
  phone: string
}

interface ContactCardsProps {
  contacts?: ContactItem[]
  className?: string
}

export default function ContactCards({
  contacts = [
    { department: 'Admissions Office', hours: 'Mon–Fri, 8:00 AM – 4:30 PM', email: 'admissions@greenfieldacademy.edu', phone: '(555) 123-9801' },
    { department: 'Student Services', hours: 'Mon–Fri, 8:00 AM – 4:00 PM', email: 'studentservices@greenfieldacademy.edu', phone: '(555) 123-9802' },
    { department: 'Finance Office', hours: 'Mon–Fri, 9:00 AM – 4:00 PM', email: 'finance@greenfieldacademy.edu', phone: '(555) 123-9803' },
  ],
  className = '',
}: Partial<ContactCardsProps>) {
  return (
    <div className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-3', className)}>
      {contacts.map((c) => (
        <Card key={c.department} className="rounded-2xl border bg-card p-5 shadow-sm">
          <h3 className="text-lg font-extrabold text-slate-900">{c.department}</h3>
          <p className="mt-2 text-sm text-slate-600">{c.hours}</p>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center gap-2 text-slate-700"><Mail className="h-4 w-4 text-[#3A56C5]" /><Link href={'mailto:' + c.email}>{c.email}</Link></p>
            <p className="flex items-center gap-2 text-slate-700"><Phone className="h-4 w-4 text-[#3A56C5]" /><Link href={'tel:' + c.phone}>{c.phone}</Link></p>
          </div>
        </Card>
      ))}
    </div>
  )
}
