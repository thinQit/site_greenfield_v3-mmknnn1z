'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WavyBackground } from '@/components/ui/backgrounds/wavy-background'
import { cn } from '@/lib/utils'

interface HeroProps {
  title?: string
  subtitle?: string
  announcement?: string
  imageSrc?: string
  className?: string
}

export default function Hero({
  title = 'Welcome to Greenfield Academy',
  subtitle = 'A modern K–12 learning community where students explore big ideas, build character, and thrive academically.',
  announcement = 'Now accepting Fall 2026 applications',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1771576864/site-images/corporate/1367269.jpg',
  className = '',
}: Partial<HeroProps>) {
  return (
    <section className={cn('relative overflow-hidden', className)}>
      <WavyBackground className="mx-auto w-full bg-gradient-to-br from-[#E8E0F0] via-white to-[#dfe6ff] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-6">
            <Badge className="rounded-full bg-[#FFC857] px-4 py-1.5 text-slate-900 hover:bg-[#FFC857]">{announcement}</Badge>
            <h1 className="text-4xl font-extrabold leading-tight text-[#1f2d5c] md:text-5xl">{title}</h1>
            <p className="max-w-xl text-slate-700">{subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-xl bg-[#3A56C5] px-6 py-3 font-bold hover:bg-[#324ab0]">
                <Link href="#admissions">Start Admissions</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-xl border-[#3A56C5] text-[#3A56C5]">
                <Link href="#programs">Explore Programs</Link>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2 text-sm">
              <div className="rounded-xl bg-white/80 p-3 text-center"><p className="font-extrabold text-[#3A56C5]">K–12</p><p className="text-slate-600">Grades</p></div>
              <div className="rounded-xl bg-white/80 p-3 text-center"><p className="font-extrabold text-[#3A56C5]">18:1</p><p className="text-slate-600">Student ratio</p></div>
              <div className="rounded-xl bg-white/80 p-3 text-center"><p className="font-extrabold text-[#3A56C5]">32</p><p className="text-slate-600">Programs</p></div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border bg-white p-2 shadow-lg">
              <Image src={imageSrc} alt="Greenfield Academy students learning together" width={1600} height={900} className="h-auto w-full rounded-2xl object-cover" unoptimized />
            </div>
          </div>
        </div>
      </WavyBackground>
    </section>
  )
}
