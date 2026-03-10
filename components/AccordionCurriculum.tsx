"use client";

import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Item {
  title: string
  content: string
}

interface AccordionCurriculumProps {
  items?: Item[]
  className?: string
}

export default function AccordionCurriculum({
  items = [
    { title: 'Elementary School (K–5)', content: 'Foundational literacy, numeracy, arts integration, and social-emotional learning in nurturing classrooms.' },
    { title: 'Middle School (6–8)', content: 'Interdisciplinary projects, exploratory electives, advisory groups, and leadership development.' },
    { title: 'High School (9–12)', content: 'College preparatory academics, AP/Honors pathways, capstone projects, and guidance counseling.' },
  ],
  className = '',
}: Partial<AccordionCurriculumProps>) {
  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => (
        <details key={item.title} className="group rounded-2xl border bg-white p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-slate-900">
            {item.title}
            <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
          </summary>
          <p className="pt-3 text-sm leading-relaxed text-slate-600">{item.content}</p>
        </details>
      ))}
    </div>
  )
}
