'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Testimonial {
  quote: string
  name: string
  context: string
}

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[]
  className?: string
}

export default function TestimonialsCarousel({
  testimonials = [
    { quote: 'Greenfield gave our daughter confidence and joy in learning.', name: 'Alicia R.', context: 'Parent of Grade 6 Student' },
    { quote: 'Teachers truly know every student and support their growth.', name: 'David M.', context: 'Parent of Grade 10 Student' },
    { quote: 'The balance of academics and creativity is outstanding.', name: 'Priya K.', context: 'Parent of Grade 3 Student' },
  ],
  className = '',
}: Partial<TestimonialsCarouselProps>) {
  const [index, setIndex] = useState(0)
  const current = testimonials[index] || testimonials[0]

  return (
    <div className={cn('space-y-4', className)}>
      <Card className="rounded-2xl border bg-white p-8 shadow-sm">
        <Quote className="h-8 w-8 text-[#FFC857]" />
        <p className="mt-4 text-lg text-slate-700">“{current?.quote || ''}”</p>
        <p className="mt-5 font-extrabold text-slate-900">{current?.name || ''}</p>
        <p className="text-sm text-slate-600">{current?.context || ''}</p>
      </Card>
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="icon" onClick={() => setIndex((v) => (v - 1 + testimonials.length) % testimonials.length)}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => setIndex((v) => (v + 1) % testimonials.length)}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
