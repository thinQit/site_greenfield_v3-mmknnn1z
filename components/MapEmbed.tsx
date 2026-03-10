"use client";

import Link from 'next/link'
import { Car, MapPinned } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface MapEmbedProps {
  address?: string
  mapUrl?: string
  parkingInfo?: string
  directionsHref?: string
  className?: string
}

export default function MapEmbed({
  address = '245 Learning Lane, Brookhaven, CA 90210',
  mapUrl = 'https://www.google.com/maps?q=Brookhaven+CA&output=embed',
  parkingInfo = 'Visitor parking is available near the Administration Building entrance.',
  directionsHref = 'https://maps.google.com',
  className = '',
}: Partial<MapEmbedProps>) {
  return (
    <Card className={cn('rounded-2xl border bg-white p-4 shadow-sm md:p-6', className)}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-slate-900">Visit Our Campus</h3>
          <p className="flex items-center gap-2 text-slate-700"><MapPinned className="h-4 w-4 text-[#3A56C5]" />{address}</p>
          <p className="flex items-start gap-2 text-sm text-slate-600"><Car className="mt-0.5 h-4 w-4 text-[#3A56C5]" />{parkingInfo}</p>
          <Button asChild className="rounded-xl bg-[#3A56C5] hover:bg-[#324ab0]">
            <Link href={directionsHref}>Get Directions</Link>
          </Button>
        </div>
        <div className="overflow-hidden rounded-xl border">
          <iframe title="Greenfield Academy location map" src={mapUrl} className="h-72 w-full md:h-full" loading="lazy" />
        </div>
      </div>
    </Card>
  )
}
